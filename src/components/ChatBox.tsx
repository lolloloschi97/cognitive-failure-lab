import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import type { ChatMessage } from '../lib/types'

const colors = ['text-navy-700', 'text-[#8a4b0f]', 'text-[#1f7a4d]', 'text-[#6a2c91]']

export function ChatBox({ title, messages, footnote }: { title: string; messages: ChatMessage[]; footnote?: string }) {
  const senders = Array.from(new Set(messages.map((m) => m.from)))
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#e9edf2] shadow-sm">
      <div className="flex items-center gap-2 bg-navy-800 px-3.5 py-2.5 text-white">
        <MessageCircle size={16} />
        <div className="text-[13.5px] font-semibold">{title}</div>
        <div className="ml-auto font-mono text-[9.5px] uppercase tracking-wider text-white/50">Conversazione di gruppo</div>
      </div>
      <div className="space-y-1.5 p-3">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.12 * i }}
            className="max-w-[86%] rounded-xl rounded-tl-sm bg-white px-3 py-1.5 shadow-sm"
          >
            <div className={`text-[11.5px] font-semibold ${colors[senders.indexOf(m.from) % colors.length]}`}>{m.from}</div>
            <div className="flex items-end gap-3 text-[14.5px] leading-snug">
              <span>{m.text}</span>
              {m.time && <span className="ml-auto shrink-0 pb-px font-mono text-[9.5px] text-ink/40">{m.time}</span>}
            </div>
          </motion.div>
        ))}
        {footnote && (
          <div className="pt-1 text-center">
            <span className="rounded-full bg-navy-800/90 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wide text-white">{footnote}</span>
          </div>
        )}
      </div>
    </div>
  )
}
