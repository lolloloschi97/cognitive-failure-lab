import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Fan, Minus, Plus, Snowflake, Thermometer } from 'lucide-react'
import type { AnswerRecord, ClimateQuestion as CQ } from '../lib/types'
import { sfx } from '../lib/sound'
import { QuestionFrame } from './QuestionFrame'
import { ScrollAnchor } from './ScrollAnchor'
import { Button, FeedbackBox, cx } from './ui'
import { Penguin } from './Penguin'
import { EXHIBITS, SCORING } from '../config'
import { Exhibit } from './Exhibit'
import { useTween } from '../lib/useTween'

const PASSENGERS = ['Passeggero 1', 'Passeggero 2', 'Passeggero 3', 'Passeggero 4']

const statusFor = (c: number) => (c > 70 ? 'Comfort adeguato' : c > 45 ? 'Lieve disagio' : c > 25 ? 'Brividi' : c > 10 ? 'Ipotermia lieve' : 'Chiede un maglione')

export function ClimateQuestion({ q, number, total, onAnswer, onNext }: {
  q: CQ; number: number; total: number; onAnswer: (a: AnswerRecord) => void; onNext: () => void
}) {
  const [temp, setTemp] = useState(q.start)
  const [phase, setPhase] = useState<'set' | 'override' | 'done'>('set')
  const [comfort, setComfort] = useState(88)
  const tween = useTween()
  const pen = SCORING.penalties[q.id]

  const clamp = (v: number) => Math.min(q.max, Math.max(q.min, v))
  const confirm = () => {
    setPhase('override')
    const from = temp
    setTimeout(() => {
      sfx.override()
      tween(from, q.forcedValue, 1800, setTemp)
      tween(88, 4, 3000, setComfort, () => {
        setPhase('done')
        onAnswer({ value: from })
      })
    }, 700)
  }

  const cold = temp <= 20
  const pct = ((temp - q.min) / (q.max - q.min)) * 100

  return (
    <QuestionFrame number={number} total={total} module={q.module} title={q.title} prompt={q.prompt}>
      <div className="rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] leading-snug text-ink/80">{q.scenario}</div>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-navy-900 to-navy-950 p-5 text-white shadow-xl">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/50">
          <span>Climatizzatore · Zona unica</span>
          <span className="flex items-center gap-1"><Thermometer size={12} /> Esterno 32 °C</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button aria-label="Diminuisci" disabled={phase !== 'set'} onClick={() => setTemp((t) => clamp(t - 1))} className="grid size-16 place-items-center rounded-full bg-white/10 active:bg-white/20 disabled:opacity-40">
            <Minus size={28} />
          </button>
          <div className="text-center">
            <div className={cx('font-mono text-[64px] font-medium leading-none tabular-nums transition-colors', cold ? 'text-[#7fc4ff]' : 'text-white')}>
              {temp}<span className="text-3xl text-white/50">°C</span>
            </div>
            <div className="mt-1 flex items-center justify-center gap-1.5 text-[12px] text-white/60">
              <Fan size={14} className={phase === 'override' ? 'animate-spin' : ''} style={{ animationDuration: '0.6s' }} />
              {phase === 'set' ? 'Impostazione conducente' : 'Ventola al massimo'}
            </div>
          </div>
          <button aria-label="Aumenta" disabled={phase !== 'set'} onClick={() => setTemp((t) => clamp(t + 1))} className="grid size-16 place-items-center rounded-full bg-white/10 active:bg-white/20 disabled:opacity-40">
            <Plus size={28} />
          </button>
        </div>

        <input
          type="range" className="rng mt-3" min={q.min} max={q.max} value={temp} disabled={phase !== 'set'}
          aria-label="Temperatura"
          style={{ ['--track' as string]: `linear-gradient(to right,#4aa3ff ${pct}%,rgba(255,255,255,.18) ${pct}%)`, ['--thumb' as string]: '#fff' }}
          onChange={(e) => setTemp(Number(e.target.value))}
        />
        <div className="flex justify-between font-mono text-[10px] text-white/40"><span>{q.min}°</span><span>{q.max}°</span></div>

        {/* cruscotto con pinguino */}
        <div className="mt-4 flex h-16 items-end justify-between border-t border-white/10 pt-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/40">Cruscotto</div>
          <AnimatePresence>
            {phase !== 'set' && (
              <motion.div initial={{ y: 30, opacity: 0, scale: 0.5 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ delay: 1, type: 'spring', stiffness: 220, damping: 12 }}>
                <Penguin size={46} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* passeggeri */}
      <div className="rounded-xl border border-line bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-navy-600">Comfort dei passeggeri</span>
          <span className={cx('font-mono text-sm font-semibold tabular-nums', comfort < 30 ? 'text-alert' : 'text-navy-900')}>{comfort}%</span>
        </div>
        <div className="space-y-2">
          {PASSENGERS.map((p, i) => {
            const c = Math.max(2, Math.round(comfort - i * (88 - comfort) * 0.08))
            return (
              <div key={p}>
                <div className="flex justify-between text-[12px]"><span>{p}</span><span className={c < 30 ? 'text-alert' : 'text-ink/60'}>{statusFor(c)}</span></div>
                <div className="mt-0.5 h-2 overflow-hidden rounded-full bg-navy-50">
                  <div className={cx('h-full rounded-full transition-colors', c < 30 ? 'bg-alert' : c < 55 ? 'bg-warn' : 'bg-navy-600')} style={{ width: `${c}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {phase === 'set' && <Button onClick={confirm}>Conferma temperatura</Button>}
      {phase !== 'set' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="space-y-3">
          <FeedbackBox tone="bad" label="Intervento automatico">
            <div className="flex items-start gap-2"><Snowflake size={18} className="mt-0.5 shrink-0 text-navy-600" />Ripristinate le impostazioni abituali del conducente.</div>
          </FeedbackBox>
          {phase === 'done' && (
            <>
              <div className="flex items-center justify-between rounded-xl border border-alert/30 bg-alert-soft px-4 py-3 text-[14px]">
                <span className="font-medium text-alert">Penalità: {pen.label.toLowerCase()}</span>
                <span className="font-mono font-semibold text-alert">−{pen.value}</span>
              </div>
              {EXHIBITS[q.id] && <Exhibit def={EXHIBITS[q.id]} tag={`Reperto ${String(number).padStart(2, '0')}`} />}
              <Button onClick={onNext}>Prosegui <ArrowRight size={18} /></Button>
              <ScrollAnchor />
            </>
          )}
        </motion.div>
      )}
    </QuestionFrame>
  )
}
