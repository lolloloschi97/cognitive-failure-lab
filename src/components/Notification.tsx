import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { sfx } from '../lib/sound'

export function Notification({ text, seconds, onClose }: { text: string; seconds: number; onClose: () => void }) {
  const cb = useRef(onClose)
  cb.current = onClose
  useEffect(() => sfx.notify(), [])
  useEffect(() => {
    const t = setTimeout(() => cb.current(), seconds * 1000)
    return () => clearTimeout(t)
  }, [seconds])
  return (
    <motion.div
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -120, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="no-print fixed inset-x-0 top-0 z-[70] px-3 pt-[max(0.6rem,env(safe-area-inset-top))]"
    >
      <button onClick={onClose} className="mx-auto flex w-full max-w-md items-start gap-3 rounded-2xl bg-neutral-900/95 p-3.5 text-left text-white shadow-2xl ring-1 ring-white/10 backdrop-blur">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#25b35a]"><MessageCircle size={19} /></span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between">
            <span className="text-[13px] font-semibold">WhatsApp</span>
            <span className="text-[11px] text-white/50">ora</span>
          </span>
          <span className="mt-0.5 block text-[13.5px] leading-snug text-white/90">{text}</span>
        </span>
      </button>
    </motion.div>
  )
}
