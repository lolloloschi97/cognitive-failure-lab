import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react'
import { MEDIA, PROCESSING_LINES, PROCESSING_STEP_MS } from '../config'
import { media } from '../lib/media'
import { sfx } from '../lib/sound'
import { Eyebrow, cx } from './ui'

function NeuralPair({ phase }: { phase: number }) {
  // phase: 0 ricerca, 1 un neurone attivo, 2 tentativo, 3 fallito
  return (
    <svg viewBox="0 0 280 90" className="mx-auto w-full max-w-xs">
      <motion.line x1="70" y1="45" x2="210" y2="45" stroke={phase >= 3 ? '#c62a3a' : '#2a5ea3'} strokeWidth="2" strokeDasharray="4 6"
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: phase >= 2 ? (phase >= 3 ? 0.45 : 1) : 0, opacity: phase >= 2 ? 1 : 0 }} transition={{ duration: 1.1 }} />
      {phase >= 3 && <text x="140" y="38" textAnchor="middle" fontSize="16" fill="#c62a3a" fontFamily="JetBrains Mono">×</text>}
      <motion.circle cx="70" cy="45" r="18" fill="#fff" stroke="#12305f" strokeWidth="2.5"
        animate={phase >= 1 ? { fill: '#dde6f3', scale: [1, 1.12, 1] } : { scale: [1, 1.05, 1] }} transition={{ repeat: phase >= 1 ? Infinity : 4, duration: 1.4 }} style={{ transformOrigin: '70px 45px' }} />
      <circle cx="70" cy="45" r="5" fill={phase >= 1 ? '#12305f' : '#c5cfdf'} />
      <circle cx="210" cy="45" r="18" fill="#f3f5f8" stroke={phase >= 3 ? '#c62a3a' : '#b9c4d6'} strokeWidth="2.5" strokeDasharray={phase >= 3 ? '0' : '5 4'} />
      <circle cx="210" cy="45" r="5" fill="#d9dfe8" />
      <text x="70" y="80" textAnchor="middle" fontSize="9" fill="#5b6b85" fontFamily="JetBrains Mono">N1</text>
      <text x="210" y="80" textAnchor="middle" fontSize="9" fill="#5b6b85" fontFamily="JetBrains Mono">N2</text>
    </svg>
  )
}

export function Processing({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (n >= PROCESSING_LINES.length) {
      const t = setTimeout(onDone, 900)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setN((x) => x + 1), PROCESSING_STEP_MS)
    return () => clearTimeout(t)
  }, [n, onDone])

  useEffect(() => {
    const l = PROCESSING_LINES[n]
    if (!l) return
    if (l.tone === 'bad') sfx.result('bad')
    else if (l.tone === 'ok') sfx.result('ok')
    else sfx.tick()
  }, [n])

  const pct = Math.min(100, Math.round((n / PROCESSING_LINES.length) * 100))
  const neuronPhase = n < 2 ? 0 : n < 4 ? 1 : n < 5 ? 2 : 3

  return (
    <div className="space-y-4">
      <div>
        <Eyebrow>Elaborazione del referto</Eyebrow>
        <h2 className="mt-1 font-serif text-[26px] font-bold text-navy-900">Analisi in corso</h2>
      </div>
      <div className="rounded-2xl border border-line bg-white p-4">
        <div className="relative mx-auto mb-3 h-44 w-full max-w-xs overflow-hidden rounded-xl bg-navy-950">
          <img src={media(MEDIA.scan.file)} alt="" className="size-full object-cover object-[50%_30%] opacity-70 grayscale contrast-125" />
          <div className="absolute inset-0 bg-navy-700/30 mix-blend-multiply" />
          <motion.div className="absolute inset-x-0 h-[3px] bg-[#6fe0a2] shadow-[0_0_14px_3px_rgba(111,224,162,.9)]" animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }} />
          <div className="absolute bottom-1.5 left-2 font-mono text-[10px] uppercase tracking-wider text-white/80">{MEDIA.scan.caption}</div>
          <div className="blink absolute right-2 top-2 flex items-center gap-1 font-mono text-[10px] text-[#ff7b88]"><i className="size-1.5 rounded-full bg-[#ff7b88]" /> REC</div>
        </div>
        <NeuralPair phase={neuronPhase} />
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy-50">
          <motion.div className="h-full bg-navy-700" animate={{ width: `${pct}%` }} transition={{ duration: 0.5 }} />
        </div>
        <div className="mt-1 text-right font-mono text-[11px] text-navy-600">{pct}%</div>
      </div>
      <div className="min-h-[360px] space-y-2 rounded-2xl bg-navy-950 p-4 font-mono text-[12.5px] leading-snug">
        {PROCESSING_LINES.slice(0, n + 1).map((l, i) => {
          const active = i === n && n < PROCESSING_LINES.length
          const color = l.tone === 'bad' ? 'text-[#ff7b88]' : l.tone === 'ok' ? 'text-[#6fe0a2]' : 'text-navy-100'
          return (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={cx('flex items-start gap-2', color)}>
              <span className="mt-0.5 shrink-0">
                {active ? <Loader2 size={14} className="animate-spin" /> : l.tone === 'bad' ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
              </span>
              <span>{l.text}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
