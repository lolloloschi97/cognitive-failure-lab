import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { AnimatePresence, motion, animate } from 'framer-motion'
import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { isMuted, setMuted, sfx, subscribeMuted } from '../lib/sound'
import { LogoMark } from './Logo'
import { INSTITUTE } from '../config'
import { cx } from './ui'

function AnimatedNumber({ value }: { value: number }) {
  const [shown, setShown] = useState(value)
  const prev = useRef(value)
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.7, onUpdate: (v) => setShown(Math.round(v)) })
    prev.current = value
    return () => c.stop()
  }, [value])
  return <>{shown}</>
}

interface Props {
  children: ReactNode
  progress?: number // 0..1
  moduleLabel?: string
  score?: number | null
  scoreDelta?: number | null
  onRestart: () => void
  dark?: boolean
}

export function Shell({ children, progress, moduleLabel, score, scoreDelta, onRestart, dark }: Props) {
  const [confirm, setConfirm] = useState(false)
  const muted = useSyncExternalStore(subscribeMuted, isMuted)
  return (
    <div className={cx('min-h-dvh bg-grid', dark && 'bg-navy-950')}>
      <header className="no-print sticky top-0 z-30 border-b border-line/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-2.5">
          <LogoMark size={30} />
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate font-serif text-[15px] font-bold text-navy-900">{INSTITUTE.short} · {INSTITUTE.protocol}</div>
            <div className="truncate font-mono text-[9.5px] uppercase tracking-[0.12em] text-navy-600/80">
              {moduleLabel ?? 'Valutazione cognitiva'}
            </div>
          </div>
          {score != null && (
            <div className="relative rounded-lg border border-line bg-white px-2.5 py-1 text-right leading-none">
              <div className="font-mono text-[8.5px] uppercase tracking-wider text-navy-600/80">Punteggio prov.</div>
              <div className="font-mono text-[17px] font-medium tabular-nums text-navy-900">
                <AnimatedNumber value={score} />
                <span className="text-[11px] text-navy-600/70">/100</span>
              </div>
              <AnimatePresence>
                {scoreDelta ? (
                  <motion.span
                    key={`${score}-${scoreDelta}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: [0, 1, 1, 0], y: [4, 16, 16, 24] }}
                    transition={{ duration: 2.2 }}
                    className={cx('absolute right-2 top-full font-mono text-xs font-semibold', scoreDelta < 0 ? 'text-alert' : 'text-ok')}
                  >
                    {scoreDelta > 0 ? '+' : ''}
                    {scoreDelta}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
          )}
          <button
            aria-label={muted ? 'Attiva i suoni' : 'Disattiva i suoni'}
            onClick={() => {
              setMuted(!muted)
              if (muted) sfx.tap()
            }}
            className="grid size-10 place-items-center rounded-lg border border-line bg-white text-navy-700 active:bg-navy-50"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button
            aria-label="Riavvia il test"
            onClick={() => setConfirm(true)}
            className="grid size-10 place-items-center rounded-lg border border-line bg-white text-navy-700 active:bg-navy-50"
          >
            <RotateCcw size={17} />
          </button>
        </div>
        {progress != null && (
          <div className="h-1 bg-navy-50">
            <motion.div
              className="h-full bg-navy-700"
              initial={false}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        )}
      </header>

      <main className="mx-auto max-w-xl px-[max(1rem,env(safe-area-inset-left))] pb-[max(4rem,env(safe-area-inset-bottom))] pt-5">{children}</main>

      <AnimatePresence>
        {confirm && (
          <motion.div
            className="no-print fixed inset-0 z-50 grid place-items-center bg-navy-950/60 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl"
            >
              <div className="font-serif text-lg font-bold text-navy-900">Riavviare la valutazione?</div>
              <p className="mt-1.5 text-sm text-ink/70">Tutte le risposte e il punteggio andranno persi.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => setConfirm(false)} className="min-h-12 rounded-xl border border-line font-semibold text-navy-900">
                  Annulla
                </button>
                <button
                  onClick={() => {
                    setConfirm(false)
                    onRestart()
                  }}
                  className="min-h-12 rounded-xl bg-navy-900 font-semibold text-white"
                >
                  Riavvia
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
