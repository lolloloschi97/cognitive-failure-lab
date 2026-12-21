import { useEffect, useRef } from 'react'

/** Quando compare, porta in vista il contenuto appena sopra (feedback + bottone). */
export function ScrollAnchor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const t = setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 350)
    return () => clearTimeout(t)
  }, [])
  return <div ref={ref} className="h-4" aria-hidden />
}
