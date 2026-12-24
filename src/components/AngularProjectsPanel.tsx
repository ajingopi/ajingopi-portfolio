import { useEffect, useRef, useState } from 'react'
import {
  mountAngularProjectsRemote,
  type AngularProjectsRemoteHandle,
  type Language,
} from 'angular_remote/projectsMount'

interface AngularProjectsPanelProps {
  lang: Language
  active: boolean
}

export default function AngularProjectsPanel({ lang, active }: AngularProjectsPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const handleRef = useRef<AngularProjectsRemoteHandle | null>(null)
  const langRef = useRef(lang)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (!active) return
    let cancelled = false
    const container = containerRef.current
    if (!container) return

    setHasError(false)

    mountAngularProjectsRemote(container, langRef.current)
      .then((handle) => {
        if (cancelled) {
          handle.unmount()
          return
        }
        handleRef.current = handle
        handle.setLanguage(langRef.current)
      })
      .catch((error: unknown) => {
        console.error('Angular Remote loading failed:', error)
        if (!cancelled) setHasError(true)
      })

    return () => {
      cancelled = true
      handleRef.current?.unmount()
      handleRef.current = null
    }
  }, [active])

  useEffect(() => {
    langRef.current = lang
    handleRef.current?.setLanguage(lang)
  }, [lang])

  return (
    <div ref={containerRef}>
      {hasError && (
        <p className="py-8 text-center" role="alert">
          Unable to load projects. Check the Angular remote server and try again.
        </p>
      )}
    </div>
  )
}
