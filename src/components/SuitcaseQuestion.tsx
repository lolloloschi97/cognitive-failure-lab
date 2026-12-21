import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BatteryCharging, Briefcase, FileText, Glasses, Hand, Layers, ScanSearch, Shirt, Snowflake, Waves } from 'lucide-react'
import type { SuitcaseQuestion as SC, AnswerRecord } from '../lib/types'
import { sfx } from '../lib/sound'
import { QuestionFrame } from './QuestionFrame'
import { ScrollAnchor } from './ScrollAnchor'
import { Button, FeedbackBox, cx } from './ui'
import { EXHIBITS, SCORING } from '../config'
import { Exhibit } from './Exhibit'

const ICONS: Record<string, typeof Shirt> = {
  layers: Layers, snowflake: Snowflake, waves: Waves, battery: BatteryCharging, glasses: Glasses, shirt: Shirt, hand: Hand, file: FileText,
}

type Phase = 'select' | 'scanning' | 'correcting' | 'done'

export function SuitcaseQuestion({ q, number, total, onAnswer, onNext }: {
  q: SC; number: number; total: number; onAnswer: (a: AnswerRecord) => void; onNext: () => void
}) {
  const [sel, setSel] = useState<string[]>([])
  const [phase, setPhase] = useState<Phase>('select')
  const [packed, setPacked] = useState<string[]>([])
  const hadSweater = sel.includes(q.protectedItemId)
  const pen = SCORING.penalties[q.id]

  const toggle = (id: string) => {
    if (phase !== 'select') return
    sfx.select()
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }

  const confirm = () => {
    setPacked(sel)
    setPhase('scanning')
    sfx.scan()
    setTimeout(() => {
      setPhase('correcting')
      if (hadSweater) {
        sfx.override()
        // dopo un momento di sospensione il sistema rimuove il maglione
        setTimeout(() => {
          setPacked((p) => p.filter((x) => x !== q.protectedItemId))
          setPhase('done')
          onAnswer({ items: sel })
        }, 1500)
      } else {
        setTimeout(() => { setPhase('done'); onAnswer({ items: sel }) }, 900)
      }
    }, 1400)
  }

  const extraNotes = q.items.filter((i) => i.note && sel.includes(i.id))
  const shown = phase === 'select' ? sel : packed

  return (
    <QuestionFrame number={number} total={total} module={q.module} title={q.title} prompt={q.prompt}>
      {/* valigia */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-navy-900 bg-white">
        <div className="flex items-center justify-between bg-navy-900 px-4 py-2 text-white">
          <div className="flex items-center gap-2 text-[13px] font-semibold"><Briefcase size={16} /> Valigia · weekend invernale</div>
          <div className="font-mono text-[11px] text-white/60">{shown.length} oggetti</div>
        </div>
        <div className="flex min-h-[84px] flex-wrap content-start gap-2 p-3">
          <AnimatePresence>
            {shown.length === 0 && (
              <motion.div exit={{ opacity: 0 }} className="m-auto py-5 font-mono text-[11.5px] uppercase tracking-wider text-navy-600/50">
                Valigia vuota
              </motion.div>
            )}
            {shown.map((id) => {
              const it = q.items.find((i) => i.id === id)!
              const Icon = ICONS[it.icon]
              const flagged = phase === 'correcting' && id === q.protectedItemId
              return (
                <motion.span
                  key={id}
                  layout
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1, backgroundColor: flagged ? '#fbe9eb' : '#eef3fa', x: flagged ? [0, -5, 5, -5, 5, 0] : 0 }}
                  exit={{ opacity: 0, y: -90, rotate: -18, scale: 0.7, transition: { duration: 0.7, ease: 'easeIn' } }}
                  transition={{ duration: 0.35 }}
                  className={cx('flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[13px] font-medium', flagged ? 'border-alert text-alert' : 'border-navy-100 text-navy-900')}
                >
                  <Icon size={14} /> {it.label}
                </motion.span>
              )
            })}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {phase === 'scanning' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center bg-navy-900/85 text-white">
              <div className="text-center">
                <ScanSearch size={30} className="mx-auto" />
                <div className="mt-2 font-mono text-[11.5px] uppercase tracking-wider">Verifica della selezione...</div>
                <motion.div className="mx-auto mt-3 h-1 w-40 overflow-hidden rounded bg-white/20">
                  <motion.div className="h-full bg-white" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.3 }} />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* oggetti */}
      <div className="grid grid-cols-2 gap-2.5">
        {q.items.map((it, i) => {
          const Icon = ICONS[it.icon]
          const on = sel.includes(it.id)
          return (
            <motion.button
              key={it.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: phase === 'select' ? 1 : 0.5, y: 0 }}
              transition={{ delay: 0.04 * i }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggle(it.id)}
              disabled={phase !== 'select'}
              aria-pressed={on}
              className={cx('flex min-h-16 items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors', on ? 'border-navy-700 bg-navy-50 ring-2 ring-navy-700/20' : 'border-line bg-white')}
            >
              <span className={cx('grid size-9 shrink-0 place-items-center rounded-lg', on ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-700')}><Icon size={18} /></span>
              <span className="text-[14.5px] font-medium leading-tight">{it.label}</span>
            </motion.button>
          )
        })}
      </div>

      {phase === 'select' && <Button disabled={sel.length === 0} onClick={confirm}>Conferma la valigia</Button>}

      {phase === 'done' && (
        <motion.div className="space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <FeedbackBox tone="bad" label="Correzione automatica">
            {hadSweater
              ? 'Il sistema ha corretto automaticamente la selezione sulla base delle abitudini del candidato.'
              : 'Nessun maglione rilevato nella selezione. Correzione non necessaria: il sistema si è limitato a prenderne atto.'}
            {extraNotes.map((n) => <div key={n.id} className="mt-1.5 text-ink/70">{n.label}: {n.note}</div>)}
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
