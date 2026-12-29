import { useEffect, useRef, useState } from 'react'

type Language = 'EN' | 'DE'

interface Props {
  lang: Language
  active: boolean
}

type VueAppInstance = {
  update: (lang: Language) => void
  unmount: () => void
}

type RemoteModule = typeof import('vue_remote/RolesPanel')
let remotePromise: Promise<RemoteModule> | null = null

function loadVueRemote() {
  if (!remotePromise) {
    remotePromise = import('vue_remote/RolesPanel').catch((error) => {
      remotePromise = null
      throw error
    })
  }

  return remotePromise
}

export default function VueRolesPanel({ lang, active }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const vueAppRef = useRef<VueAppInstance | null>(null)
  const langRef = useRef(lang)

  const [status, setStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle')
  const [retryAttempt, setRetryAttempt] = useState(0)

  useEffect(() => {
    langRef.current = lang
  }, [lang])

  useEffect(() => {
    if (!active || vueAppRef.current) return

    let cancelled = false

    setStatus('loading')

    loadVueRemote()
      .then(({ mount }) => {
        if (cancelled || !containerRef.current) return

        vueAppRef.current = mount(containerRef.current, langRef.current)

        setStatus('loaded')
      })
      .catch((error) => {
        console.error('Vue Remote loading failed:', error)

        if (!cancelled) {
          setStatus('error')
        }
      })

    return () => {
      cancelled = true
    }
  }, [active, retryAttempt])

  useEffect(() => {
    vueAppRef.current?.update(lang)
  }, [lang])

  useEffect(() => {
    return () => {
      vueAppRef.current?.unmount()
      vueAppRef.current = null
    }
  }, [])

  return (
    <div>
      {status === 'loading' && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent" />
          <p className="mt-4 text-sm">Your content is being loaded...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="py-8 text-center">
          <p>Unable to load content.</p>
          <button type="button" onClick={() => setRetryAttempt((count) => count + 1)}>
            Retry
          </button>
        </div>
      )}

      <div ref={containerRef} style={{ display: status === 'loaded' ? 'block' : 'none' }} />
    </div>
  )
}
