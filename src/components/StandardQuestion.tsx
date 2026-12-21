import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, PhoneIncoming } from 'lucide-react'
import type { AnswerRecord, StandardQuestion as SQ } from '../lib/types'
import { QuestionFrame } from './QuestionFrame'
import { ChatBox } from './ChatBox'
import { CallOverlay } from './CallOverlay'
import { ScrollAnchor } from './ScrollAnchor'
import { Button, FeedbackBox, Stamp, cx } from './ui'
import { CALL, EXHIBITS } from '../config'
import { sfx } from '../lib/sound'
import { Exhibit } from './Exhibit'

interface Props {
  q: SQ
  number: number
  total: number
  onAnswer: (a: AnswerRecord) => void
  onNext: () => void
  /** Etichetta del bottone di avanzamento */
  nextLabel?: string
  /** Opzioni da usare nel ricorso */
  hideProgressNote?: boolean
}

export function StandardQuestion({ q, number, total, onAnswer, onNext, nextLabel = 'Prosegui' }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const [call, setCall] = useState<'pending' | 'ringing' | 'done'>(q.interruption ? 'pending' : 'done')
  const [callDecision, setCallDecision] = useState<'accept' | 'reject' | undefined>()
  const [resumed, setResumed] = useState(false)

  useEffect(() => {
    if (call !== 'pending') return
    const t = setTimeout(() => setCall('ringing'), CALL.interruptAfterMs)
    return () => clearTimeout(t)
  }, [call])

  const choose = (id: string) => {
    if (selected) return
    if (call === 'pending') {
      // Il candidato prova a rispondere: la chiamata arriva esattamente ora.
      setCall('ringing')
      return
    }
    if (call === 'ringing') return
    setSelected(id)
    sfx.select()
    const tn = q.options.find((o) => o.id === id)?.tone
    if (tn) setTimeout(() => sfx.result(tn), 260)
    onAnswer({ optionId: id, call: callDecision })
  }

  const chosen = q.options.find((o) => o.id === selected)

  return (
    <>
      <QuestionFrame number={number} total={total} module={q.module} title={q.title} prompt={q.prompt}>
        {q.chat && <ChatBox {...q.chat} />}

        {resumed && !selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-navy-600">
            <PhoneIncoming size={14} /> Quesito ripreso dopo interruzione
          </motion.div>
        )}

        <div className="space-y-2.5">
          {q.options.map((o, i) => {
            const isSel = selected === o.id
            return (
              <motion.button
                key={o.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: selected && !isSel ? 0.4 : 1, y: 0 }}
                transition={{ delay: 0.06 * i + 0.1 }}
                whileTap={selected ? undefined : { scale: 0.98 }}
                onClick={() => choose(o.id)}
                disabled={!!selected}
                className={cx(
                  'flex min-h-16 w-full items-center gap-3.5 rounded-xl border bg-white px-4 py-3.5 text-left transition-colors',
                  isSel ? 'border-navy-700 bg-navy-50 ring-2 ring-navy-700/20' : 'border-line active:bg-navy-50',
                )}
              >
                <span className={cx('grid size-8 shrink-0 place-items-center rounded-lg font-mono text-[13px] font-medium', isSel ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-700')}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-[15.5px] leading-snug text-ink">{o.label}</span>
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence>
          {chosen && (
            <motion.div key="fb" className="space-y-3" initial={{ opacity: 1 }}>
              <div className="relative">
                <FeedbackBox tone={chosen.tone}>{chosen.feedback}</FeedbackBox>
                {chosen.annulled && (
                  <motion.div
                    initial={{ opacity: 0, scale: 2.2, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: -9 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 16 }}
                    className="pointer-events-none absolute -top-5 right-2"
                  >
                    <Stamp className="bg-white/70 !text-base">Annullato</Stamp>
                  </motion.div>
                )}
              </div>
              {EXHIBITS[q.id] && <Exhibit def={EXHIBITS[q.id]} tag={`Reperto ${String(number).padStart(2, '0')}`} />}
              <Button onClick={onNext}>
                {nextLabel} <ArrowRight size={18} />
              </Button>
              <ScrollAnchor />
            </motion.div>
          )}
        </AnimatePresence>
      </QuestionFrame>

      <AnimatePresence>
        {call === 'ringing' && (
          <CallOverlay
            onDone={(d) => {
              setCallDecision(d)
              setCall('done')
              setResumed(true)
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
