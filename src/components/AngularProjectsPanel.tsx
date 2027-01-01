import { useEffect, useRef, useState } from 'react'
import type { AngularProjectsRemoteHandle, Language } from 'angular_remote/projectsMount'

interface AngularProjectsPanelProps {
  lang: Language
  active: boolean
}

type AngularRemoteModule = typeof import('angular_remote/projectsMount')
let angularRemotePromise: Promise<AngularRemoteModule> | null = null

function loadAngularRemote() {
  if (!angularRemotePromise) {
    angularRemotePromise = import('angular_remote/projectsMount').catch((error: unknown) => {
      angularRemotePromise = null
      throw error
    })
  }

  return angularRemotePromise
}

export default function AngularProjectsPanel({ lang, active }: AngularProjectsPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const handleRef = useRef<AngularProjectsRemoteHandle | null>(null)
  const langRef = useRef(lang)

  const [prevActive, setPrevActive] = useState(active)
  const [sessionId, setSessionId] = useState(0)
  const [retryAttempt, setRetryAttempt] = useState(0)
  const [mountResult, setMountResult] = useState<{
    key: string
    state: 'loaded' | 'error'
  } | null>(null)

  if (active !== prevActive) {
    setPrevActive(active)
    if (active) {
      setSessionId((count) => count + 1)
    }
  }

  const mountKey = `${sessionId}-${retryAttempt}`
  const status = !active ? 'idle' : mountResult?.key === mountKey ? mountResult.state : 'loading'

  useEffect(() => {
    langRef.current = lang
    handleRef.current?.setLanguage(lang)
  }, [lang])

  useEffect(() => {
    if (!active) return
    let cancelled = false
    const container = containerRef.current
    if (!container) return

    loadAngularRemote()
      .then(({ mountAngularProjectsRemote }) =>
        mountAngularProjectsRemote(container, langRef.current),
      )
      .then((handle) => {
        if (cancelled) {
          handle.unmount()
          return
        }
        handleRef.current = handle
        handle.setLanguage(langRef.current)
        setMountResult({ key: mountKey, state: 'loaded' })
      })
      .catch((error: unknown) => {
        console.error('Angular Remote loading failed:', error)
        if (!cancelled) {
          setMountResult({ key: mountKey, state: 'error' })
        }
      })

    return () => {
      cancelled = true
      handleRef.current?.unmount()
      handleRef.current = null
    }
  }, [active, mountKey])

  return (
    <div>
      {status === 'loading' && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent" />
          <p className="mt-4 text-sm">Your content is being loaded...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="py-8 text-center" role="alert">
          <p>Unable to load projects. Check the Angular remote server and try again.</p>
          <button
            type="button"
            onClick={() => setRetryAttempt((count) => count + 1)}
            className="mt-3 inline-flex cursor-pointer items-center rounded-lg border border-slate-300 px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-600 dark:hover:bg-slate-800"
          >
            Retry
          </button>
        </div>
      )}

      <div ref={containerRef} style={{ display: status === 'loaded' ? 'block' : 'none' }} />
    </div>
  )
}
