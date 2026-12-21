import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Gavel } from 'lucide-react'
import { Button, Eyebrow, FeedbackBox, Stamp, cx } from './ui'
import { APPEAL, APPOINTMENT, MEDIA } from '../config'
import { media } from '../lib/media'

export function Appeal({ onBack }: { onBack: () => void }) {
  const [sel, setSel] = useState<string | null>(null)
  const [rejected, setRejected] = useState(false)

  const choose = (id: string) => {
    if (sel) return
    setSel(id)
    setTimeout(() => setRejected(true), 900)
  }

  return (
    <div className="space-y-4">
      <div>
        <Eyebrow className="flex items-center gap-1.5"><Gavel size={13} /> Procedura di ricorso</Eyebrow>
        <h2 className="mt-1 font-serif text-[24px] font-bold leading-snug text-navy-900">{APPEAL.intro}</h2>
        <p className="mt-2 text-[14.5px] text-ink/70">{APPEAL.ask}</p>
      </div>
      <div className="rounded-xl border border-line bg-white px-4 py-3 font-serif text-[17px] font-bold leading-snug text-navy-900">
        {APPOINTMENT.question}
      </div>
      <div className="space-y-2.5">
        {APPOINTMENT.options.map((o, i) => (
          <motion.button
            key={o.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: sel && sel !== o.id ? 0.4 : 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            onClick={() => choose(o.id)}
            disabled={!!sel}
            className={cx('flex min-h-16 w-full items-center gap-3.5 rounded-xl border bg-white px-4 py-3.5 text-left', sel === o.id ? 'border-navy-700 bg-navy-50' : 'border-line active:bg-navy-50')}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-navy-50 font-mono text-[13px] text-navy-700">{String.fromCharCode(65 + i)}</span>
            <span className="text-[15.5px] leading-snug">{o.label}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {sel && !rejected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center font-mono text-[11.5px] uppercase tracking-wider text-navy-600">
            Valutazione del ricorso in corso...
          </motion.div>
        )}
        {rejected && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <div className="relative">
              <FeedbackBox tone="bad" label="Decisione del comitato">{APPEAL.rejected}</FeedbackBox>
              <motion.div initial={{ opacity: 0, scale: 2.2, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: -8 }} transition={{ delay: 0.4, type: 'spring', stiffness: 300, damping: 16 }} className="pointer-events-none absolute -top-5 right-2">
                <Stamp className="bg-white/70 !text-base">Respinto</Stamp>
              </motion.div>
            </div>
            <motion.img initial={{ scale: 0, rotate: 20 }} animate={{ scale: 1, rotate: -4 }} transition={{ delay: 0.6, type: 'spring', stiffness: 240, damping: 11 }} src={media(MEDIA.appealSticker)} alt="" className="mx-auto h-44 drop-shadow-lg" />
            <Button variant="ghost" onClick={onBack}><ArrowLeft size={17} /> Torna al referto</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
