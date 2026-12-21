import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Radio, Volume1, Volume2 } from 'lucide-react'
import type { AnswerRecord, RadioQuestion as RQ } from '../lib/types'
import { sfx } from '../lib/sound'
import { QuestionFrame } from './QuestionFrame'
import { ScrollAnchor } from './ScrollAnchor'
import { Button, FeedbackBox, cx } from './ui'
import { EXHIBITS, SCORING } from '../config'
import { Exhibit } from './Exhibit'
import { useTween } from '../lib/useTween'

const BARS = 18
const bubbles = ['Come?', 'COSA?', 'NON SENTO!', '...']

export function RadioQuestion({ q, number, total, onAnswer, onNext }: {
  q: RQ; number: number; total: number; onAnswer: (a: AnswerRecord) => void; onNext: () => void
}) {
  const [vol, setVol] = useState(35)
  const [phase, setPhase] = useState<'set' | 'override' | 'done'>('set')
  const tween = useTween()
  const pen = SCORING.penalties[q.id]
  const loud = vol > 80

  const confirm = () => {
    const from = vol
    setPhase('override')
    setTimeout(() => {
      sfx.override()
      tween(from, q.forcedValue, 1300, setVol, () => {
        setPhase('done')
        onAnswer({ value: from })
      })
    }, 600)
  }

  const db = Math.round(40 + vol * 0.62)
  const amp = 0.08 + (vol / 100) * 0.92

  return (
    <QuestionFrame number={number} total={total} module={q.module} title={q.title} prompt={q.prompt}>
      <div className="rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] leading-snug text-ink/80">{q.scenario}</div>

      <div className={cx('relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#1a1f29] to-[#090b10] p-5 text-white shadow-xl', phase === 'override' && vol > 70 && 'shake')}>
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/50">
          <span className="flex items-center gap-1.5"><Radio size={13} /> Autoradio</span>
          <span>FM 101.3</span>
        </div>

        <div className="mt-3 rounded-xl border border-white/10 bg-black/60 p-3">
          <div className="flex h-16 items-end gap-[3px]">
            {Array.from({ length: BARS }).map((_, i) => (
              <div
                key={i}
                className={cx('eq-bar flex-1 rounded-sm', vol > 85 ? 'bg-[#ff4d5e]' : vol > 60 ? 'bg-[#ffb454]' : 'bg-[#5ab0ff]')}
                style={{ height: '100%', ['--amp' as string]: Math.min(1, amp * (0.6 + ((i * 7) % 5) * 0.12)), animationDuration: `${0.35 + ((i * 13) % 7) * 0.06}s`, animationDelay: `${(i % 6) * 0.05}s` }}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-white/60">
            <span>Traccia 07</span>
            <span className={cx(loud && 'font-semibold text-[#ff4d5e]')}>{db} dB</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Volume1 size={22} className="shrink-0 text-white/60" />
          <input
            type="range" className="rng" min={0} max={100} value={vol} disabled={phase !== 'set'} aria-label="Volume"
            style={{ ['--track' as string]: `linear-gradient(to right,${loud ? '#ff4d5e' : '#5ab0ff'} ${vol}%,rgba(255,255,255,.18) ${vol}%)`, ['--thumb' as string]: '#fff' }}
            onChange={(e) => setVol(Number(e.target.value))}
          />
          <Volume2 size={22} className="shrink-0 text-white/60" />
        </div>
        <div className="mt-1 text-center font-mono text-[34px] font-medium tabular-nums">{vol}</div>

        {phase !== 'set' && vol > 70 && (
          <>
            <div className="mt-2 flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#ff4d5e]">
              <span className="blink size-2 rounded-full bg-[#ff4d5e]" /> Soglia acustica superata
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {bubbles.map((b, i) => (
                <motion.span key={b} initial={{ opacity: 0, scale: 0.4, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.15 * i, type: 'spring' }}
                  className="rounded-2xl rounded-bl-sm bg-white/90 px-3 py-1.5 text-[12.5px] font-semibold text-navy-900">
                  {b}
                </motion.span>
              ))}
            </div>
          </>
        )}
      </div>

      {phase === 'set' && <Button onClick={confirm}>Conferma volume</Button>}
      {phase === 'done' && (
        <motion.div className="space-y-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <FeedbackBox tone="bad" label="Discrepanza rilevata">
            Rilevata una discrepanza tra risposta dichiarata e comportamento osservato. Ripristinato il volume abituale.
          </FeedbackBox>
          <div className="flex items-center justify-between rounded-xl border border-alert/30 bg-alert-soft px-4 py-3 text-[14px]">
            <span className="font-medium text-alert">Penalità: {pen.label.toLowerCase()}</span>
            <span className="font-mono font-semibold text-alert">−{pen.value}</span>
          </div>
          {EXHIBITS[q.id] && <Exhibit def={EXHIBITS[q.id]} tag={`Reperto ${String(number).padStart(2, '0')}`} />}
          <Button onClick={onNext}>Prosegui <ArrowRight size={18} /></Button>
          <ScrollAnchor />
        </motion.div>
      )}
    </QuestionFrame>
  )
}
