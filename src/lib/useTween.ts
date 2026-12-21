import { useCallback, useEffect, useRef } from 'react'

/** Anima un valore numerico da->a in `ms` millisecondi (ease-in-out). */
export function useTween() {
  const timer = useRef<number | null>(null)
  useEffect(() => () => { if (timer.current) cancelAnimationFrame(timer.current) }, [])
  return useCallback((from: number, to: number, ms: number, onTick: (v: number) => void, onDone?: () => void) => {
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms)
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      onTick(Math.round(from + (to - from) * e))
      if (p < 1) timer.current = requestAnimationFrame(step)
      else onDone?.()
    }
    timer.current = requestAnimationFrame(step)
  }, [])
}
