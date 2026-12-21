import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, FileSignature, ShieldAlert } from 'lucide-react'
import { Button, Card, Eyebrow, cx } from './ui'
import { CONSENT } from '../config'

export function Consent({ onAccept }: { onAccept: () => void }) {
  const [checked, setChecked] = useState<boolean[]>(CONSENT.items.map(() => false))
  const [refused, setRefused] = useState(false)
  const all = checked.every(Boolean)

  return (
    <AnimatePresence mode="wait">
      {refused ? (
        <motion.div key="r" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-4">
          <Card className="border-alert/40 text-center">
            <ShieldAlert size={38} className="mx-auto text-alert" />
            <Eyebrow className="mt-3 !text-alert">Esito preliminare</Eyebrow>
            <p className="mt-2 font-serif text-[21px] font-bold leading-snug text-navy-900">{CONSENT.refusal}</p>
          </Card>
          <Button onClick={() => setRefused(false)}>{CONSENT.refusalBack}</Button>
        </motion.div>
      ) : (
        <motion.div key="c" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-4">
          <div>
            <Eyebrow className="flex items-center gap-1.5"><FileSignature size={13} /> Modulo IEIA-2026/C</Eyebrow>
            <h2 className="mt-1 font-serif text-[26px] font-bold text-navy-900">{CONSENT.title}</h2>
            <p className="mt-1 text-[14.5px] text-ink/70">{CONSENT.intro}</p>
          </div>
          <div className="space-y-2.5">
            {CONSENT.items.map((t, i) => (
              <motion.button
                key={t}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                className={cx(
                  'flex w-full items-start gap-3 rounded-xl border bg-white p-4 text-left transition-colors',
                  checked[i] ? 'border-navy-700 bg-navy-50' : 'border-line',
                )}
                role="checkbox"
                aria-checked={checked[i]}
              >
                <span className={cx('mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 transition-colors', checked[i] ? 'border-navy-700 bg-navy-700 text-white' : 'border-navy-600/40')}>
                  {checked[i] && <Check size={15} strokeWidth={3} />}
                </span>
                <span className="text-[15px] leading-snug">{t}</span>
              </motion.button>
            ))}
          </div>
          <Button disabled={!all} onClick={onAccept}>{CONSENT.accept}</Button>
          <button onClick={() => setRefused(true)} className="min-h-12 w-full text-sm font-medium text-navy-600 underline-offset-4 active:underline">
            {CONSENT.refuse}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
