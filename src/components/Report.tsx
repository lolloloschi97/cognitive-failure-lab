import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { sfx } from '../lib/sound'
import { Award, Gavel, RotateCcw, ScrollText } from 'lucide-react'
import { LogoLockup } from './Logo'
import { Button, Card, Eyebrow, Meter, Stamp, cx } from './ui'
import { INSTITUTE, MEDIA, PASS_THRESHOLD, REPORT } from '../config'
import { Photo } from './Exhibit'
import { media } from '../lib/media'
import type { ScoreResult } from '../lib/types'
import type { Indicator } from '../lib/scoring'

export interface ReportData {
  name: string
  protocol: string
  date: string
  score: ScoreResult
  indicators: Indicator[]
}

function Gauge({ value }: { value: number }) {
  const r = 52
  const c = Math.PI * r
  return (
    <svg viewBox="0 0 140 84" className="w-44">
      <path d="M18 70a52 52 0 0 1 104 0" fill="none" stroke="#e4e9f1" strokeWidth="11" strokeLinecap="round" />
      <motion.path d="M18 70a52 52 0 0 1 104 0" fill="none" stroke="#c62a3a" strokeWidth="11" strokeLinecap="round"
        strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1.4, ease: 'easeOut', delay: 0.4 }} />
      {/* soglia */}
      {(() => {
        const a = Math.PI * (1 - PASS_THRESHOLD / 100)
        const x1 = 70 + Math.cos(a) * 44, y1 = 70 - Math.sin(a) * 44
        const x2 = 70 + Math.cos(a) * 62, y2 = 70 - Math.sin(a) * 62
        return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0b1f3f" strokeWidth="2.5" />
      })()}
      <text x="70" y="62" textAnchor="middle" fontSize="30" fontWeight="700" fill="#c62a3a" fontFamily="Fraunces, serif">{value}</text>
      <text x="70" y="78" textAnchor="middle" fontSize="8.5" fill="#5b6b85" fontFamily="JetBrains Mono">su 100 · soglia {PASS_THRESHOLD}</text>
    </svg>
  )
}

export function Report({ data, onAppeal, onCertificate, onRestart }: {
  data: ReportData
  onAppeal: () => void
  onCertificate: () => void
  onRestart: () => void
}) {
  const { score } = data
  useEffect(() => {
    const t = setTimeout(sfx.verdict, 500)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="space-y-4">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="relative overflow-hidden !p-0">
          <div className="flex items-center justify-between bg-navy-900 px-5 py-4"><LogoLockup light /></div>
          <div className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Eyebrow>Referto di valutazione straordinaria</Eyebrow>
                <div className="mt-1 font-serif text-xl font-bold text-navy-900">{data.name}</div>
              </div>
              <div className="text-right font-mono text-[10.5px] leading-relaxed text-navy-600">
                <div>{data.protocol}</div>
                <div>{data.date}</div>
              </div>
            </div>

            <div className="relative flex flex-col items-center rounded-xl bg-navy-50 py-5">
              <div className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy-600">Esito</div>
              <motion.div initial={{ opacity: 0, scale: 2.4, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -5 }} transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 14 }}>
                <Stamp className="!text-[28px]" rotate={0}>{REPORT.verdict}</Stamp>
              </motion.div>
              <div className="mt-3"><Gauge value={score.total} /></div>
            </div>
          </div>
        </Card>
      </motion.div>

      <Card>
        <Eyebrow>Profilo cognitivo</Eyebrow>
        <div className="mt-4 space-y-3.5">
          {data.indicators.map((it, i) => (
            <Meter key={it.key} label={it.label} value={it.value} strong={it.strong} delay={0.15 * i} danger={it.key === 'autonomia'} />
          ))}
        </div>
        <div className="mt-4 flex items-center gap-4 font-mono text-[10px] uppercase tracking-wide text-navy-600/80">
          <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-navy-700" /> Competenza</span>
          <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-alert" /> Anomalia</span>
        </div>
      </Card>

      <Card>
        <Eyebrow>Dettaglio del punteggio</Eyebrow>
        <div className="mt-3 divide-y divide-line text-[13.5px]">
          {score.lines.map((l, i) => (
            <motion.div key={l.key} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="flex items-start justify-between gap-3 py-2">
              <span className={cx('leading-snug', l.kind === 'annulled' && 'text-ink/50 line-through decoration-alert/60')}>
                {l.label}
                {l.note && <span className="block text-[11.5px] text-alert no-underline">{l.note}</span>}
              </span>
              <span className={cx('shrink-0 font-mono font-medium tabular-nums', l.value < 0 ? 'text-alert' : l.value > 0 ? 'text-navy-700' : 'text-ink/40')}>
                {l.value > 0 ? '+' : ''}{l.value}
              </span>
            </motion.div>
          ))}
          <div className="flex items-center justify-between pt-3 font-semibold">
            <span>Punteggio finale</span>
            <span className="font-mono text-lg text-alert">{score.total}/100</span>
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <Eyebrow>Diagnosi</Eyebrow>
          <p className="mt-1.5 font-serif text-[17px] italic leading-relaxed text-navy-900">{REPORT.diagnosis}</p>
        </div>
        <div>
          <Eyebrow>Prescrizioni</Eyebrow>
          <ol className="mt-2 space-y-2">
            {REPORT.prescriptions.map((p, i) => (
              <li key={p} className="flex gap-3 text-[14.5px] leading-snug">
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-navy-900 font-mono text-[11px] text-white">{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl bg-navy-50 p-3.5">
          <Eyebrow>Prognosi</Eyebrow>
          <p className="mt-1 text-[15px] font-medium text-navy-900">{REPORT.prognosis}</p>
          <motion.img initial={{ scale: 0, rotate: -30 }} whileInView={{ scale: 1, rotate: 4 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, damping: 12 }} src={media(MEDIA.prognosisSticker)} alt="" className="mx-auto mt-2 h-36 drop-shadow-lg" />
        </div>
      </Card>

      <Card className="space-y-5">
        <Eyebrow>Dossier fotografico allegato al referto</Eyebrow>
        {MEDIA.dossier.map((d, i) => (
          <Photo key={d.file} file={d.file} focus={d.focus} caption={d.caption} rotate={i % 2 ? 1.5 : -1.5} delay={0} />
        ))}
      </Card>

      <div className="space-y-2.5 pt-1">
        <Button variant="danger" onClick={onAppeal}><Gavel size={18} /> {REPORT.appealCta}</Button>
        <Button onClick={onCertificate}><Award size={18} /> {REPORT.certificateCta}</Button>
        <Button variant="ghost" onClick={onRestart}><RotateCcw size={17} /> {REPORT.restartCta}</Button>
      </div>
      <p className="flex items-center justify-center gap-1.5 pt-2 text-center font-mono text-[10px] uppercase tracking-wider text-navy-600/60">
        <ScrollText size={12} /> {INSTITUTE.protocol} · documento a scopo satirico
      </p>
    </div>
  )
}
