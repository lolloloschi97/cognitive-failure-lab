import { motion } from 'framer-motion'
import { ArrowRight, Clock, FileQuestion, Layers } from 'lucide-react'
import { LogoLockup } from './Logo'
import { BellCurve } from './BellCurve'
import { Button, Card, Eyebrow } from './ui'
import { INSTITUTE, MEDIA, QUESTIONS, WELCOME } from '../config'
import { Photo } from './Exhibit'

const item = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.1 + i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
})

export function Welcome({ onStart }: { onStart: () => void }) {
  const modules = new Set(QUESTIONS.map((q) => q.module)).size
  return (
    <div className="space-y-4">
      <motion.div {...item(0)} className="overflow-hidden rounded-2xl bg-navy-900 p-5 text-white shadow-[0_20px_40px_-20px_rgba(11,31,63,.8)]">
        <LogoLockup light />
        <div className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy-100/70">Protocollo {INSTITUTE.protocol}</div>
        <h1 className="mt-1.5 font-serif text-[29px] font-bold leading-[1.1]">{INSTITUTE.title}</h1>
        <p className="mt-2 font-serif text-[17px] italic text-navy-100">{INSTITUTE.subtitle}</p>
        <div className="mt-5 border-t border-white/15 pt-3 text-[11.5px] leading-snug text-navy-100/70">
          {INSTITUTE.protocolLong}
        </div>
      </motion.div>

      <motion.div {...item(1)}>
        <Card className="space-y-3 text-[15px] leading-relaxed">
          <Eyebrow>Comunicazione ufficiale al candidato</Eyebrow>
          <p className="font-medium text-navy-900">{WELCOME.lead}</p>
          <p className="text-ink/80">{WELCOME.body}</p>
        </Card>
      </motion.div>

      <motion.div {...item(2)}>
        <Photo file={MEDIA.welcomeGroup.file} caption={MEDIA.welcomeGroup.caption} rotate={-1.5} tag="Allegato 1" delay={0.5} />
      </motion.div>

      <motion.div {...item(2)} className="grid grid-cols-3 gap-2.5">
        {[
          { icon: Clock, v: WELCOME.duration, l: 'Durata stimata' },
          { icon: FileQuestion, v: String(QUESTIONS.length), l: 'Quesiti' },
          { icon: Layers, v: String(modules), l: 'Moduli' },
        ].map(({ icon: Icon, v, l }) => (
          <div key={l} className="rounded-xl border border-line bg-white p-3 text-center">
            <Icon size={17} className="mx-auto text-navy-600" />
            <div className="mt-1 font-serif text-[19px] font-bold text-navy-900">{v}</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-navy-600/80">{l}</div>
          </div>
        ))}
      </motion.div>

      <motion.div {...item(3)}>
        <Card>
          <Eyebrow>Distribuzione dell'intelligenza nella popolazione</Eyebrow>
          <div className="mt-1 text-[12.5px] text-ink/60">Quoziente intellettivo, campione europeo, n = 1.000.000 (stimato)</div>
          <div className="mt-2">
            <BellCurve candidate={WELCOME.candidateIQ} />
          </div>
          <div className="mt-1 flex items-center gap-2 rounded-lg bg-alert-soft px-3 py-2 text-[12.5px] text-alert">
            <span className="blink size-2 rounded-full bg-alert" />
            Posizione preliminare del candidato: percentile 0,3
          </div>
        </Card>
      </motion.div>

      <motion.div {...item(4)}>
        <Button onClick={onStart}>
          {WELCOME.cta} <ArrowRight size={18} />
        </Button>
      </motion.div>
    </div>
  )
}
