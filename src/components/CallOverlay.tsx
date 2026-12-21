import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, PhoneOff, User } from 'lucide-react'
import { CALL, MEDIA } from '../config'
import { media } from '../lib/media'
import { sfx, startRingtone } from '../lib/sound'
import { FeedbackBox } from './ui'

type Phase = 'ringing' | 'talking' | 'accepted' | 'rejected'

export function CallOverlay({ onDone }: { onDone: (d: 'accept' | 'reject') => void }) {
  const [phase, setPhase] = useState<Phase>('ringing')
  const [lines, setLines] = useState(0)
  const [secs, setSecs] = useState(0)

  useEffect(() => {
    if (phase !== 'ringing') return
    return startRingtone()
  }, [phase])

  useEffect(() => {
    if (phase === 'talking') sfx.connect()
    if (phase === 'accepted' || phase === 'rejected') sfx.hangup()
  }, [phase])

  useEffect(() => {
    if (phase === 'talking' && lines > 0) sfx.blip(CALL.conversation[lines - 1]?.who === 'Candidato')
  }, [phase, lines])

  useEffect(() => {
    if (phase !== 'talking') return
    const t = setInterval(() => setLines((n) => Math.min(n + 1, CALL.conversation.length)), 1300)
    const s = setInterval(() => setSecs((n) => n + 1), 1000)
    return () => {
      clearInterval(t)
      clearInterval(s)
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'talking' && lines >= CALL.conversation.length) {
      const t = setTimeout(() => setPhase('accepted'), 1400)
      return () => clearTimeout(t)
    }
  }, [phase, lines])

  const mmss = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-gradient-to-b from-[#16202e] to-[#05080d] text-white"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
    >
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 pb-10 pt-[max(2.5rem,env(safe-area-inset-top))]">
        {(phase === 'ringing' || phase === 'talking') && (
          <>
            <div className="mt-8 text-center">
              <div className="relative mx-auto grid size-28 place-items-center">
                {phase === 'ringing' &&
                  [0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="absolute inset-0 rounded-full border border-white/40"
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                    />
                  ))}
                <div className="relative grid size-24 place-items-center overflow-hidden rounded-full bg-white/10 ring-2 ring-white/30">
                  <User size={44} className="absolute text-white/80" />
                  <img src={media(MEDIA.callAvatar)} alt="" className="relative size-full object-cover object-top" />
                </div>
              </div>
              <div className="mt-6 text-[22px] font-semibold leading-tight">{CALL.caller}</div>
              <div className="mt-1.5 text-sm text-white/60">
                {phase === 'ringing' ? 'Chiamata in arrivo...' : `In chiamata · ${mmss}`}
              </div>
            </div>

            {phase === 'talking' && (
              <div className="mt-8 flex-1 space-y-2.5 overflow-hidden">
                {CALL.conversation.slice(0, lines).map((l, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug ${
                      l.who === 'Candidato' ? 'ml-auto bg-navy-700' : 'bg-white/10'
                    }`}
                  >
                    <div className="mb-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/50">{l.who}</div>
                    {l.text}
                  </motion.div>
                ))}
              </div>
            )}

            {phase === 'ringing' && (
              <div className="mt-auto grid grid-cols-2 gap-6 px-2">
                <button onClick={() => setPhase('rejected')} className="flex flex-col items-center gap-2">
                  <span className="grid size-[72px] place-items-center rounded-full bg-[#e5384a] shadow-lg active:scale-95"><PhoneOff size={30} /></span>
                  <span className="text-sm font-medium">Rifiuta</span>
                </button>
                <button onClick={() => setPhase('talking')} className="flex flex-col items-center gap-2">
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="grid size-[72px] place-items-center rounded-full bg-[#30c25f] shadow-lg"
                  >
                    <Phone size={30} />
                  </motion.span>
                  <span className="text-sm font-medium">Rispondi</span>
                </button>
              </div>
            )}
          </>
        )}

        {(phase === 'accepted' || phase === 'rejected') && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="my-auto space-y-4 text-neutral-900">
            <FeedbackBox tone={phase === 'accepted' ? 'bad' : 'warn'} label="Rilevamento comportamentale">
              {phase === 'accepted' ? CALL.acceptMessage : CALL.rejectMessage}
            </FeedbackBox>
            <button
              onClick={() => onDone(phase === 'accepted' ? 'accept' : 'reject')}
              className="min-h-14 w-full rounded-xl bg-white text-[15.5px] font-semibold text-navy-900 active:bg-navy-50"
            >
              Riprendi il quesito
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
