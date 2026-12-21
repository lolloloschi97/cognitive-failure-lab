import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Printer } from 'lucide-react'
import { LogoMark } from './Logo'
import { Button } from './ui'
import { CERTIFICATE, INSTITUTE, PASS_THRESHOLD, REPORT } from '../config'
import type { ReportData } from './Report'

const W = 794
const H = 1123

export function Certificate({ data, onBack }: { data: ReportData; onBack: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.45)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / W)))
    ro.observe(el)
    setScale(Math.min(1, el.clientWidth / W))
    return () => ro.disconnect()
  }, [])

  return (
    <div className="space-y-4">
      <div className="no-print space-y-2.5">
        <Button onClick={() => window.print()}><Printer size={18} /> Stampa o salva come PDF</Button>
        <Button variant="ghost" onClick={onBack}><ArrowLeft size={17} /> Torna al referto</Button>
      </div>

      <div ref={wrap} id="certificate-wrap" className="w-full" style={{ height: H * scale }}>
        <div
          id="certificate"
          className="relative origin-top-left overflow-hidden bg-white shadow-2xl ring-1 ring-black/10"
          style={{ width: W, height: H, transform: `scale(${scale})` }}
        >
          <div className="absolute inset-[22px] border-[3px] border-navy-900" />
          <div className="absolute inset-[32px] border border-navy-700/50" />
          <div className="absolute inset-0 bg-grid opacity-60" />

          <div className="absolute inset-[60px] flex flex-col items-center text-center">
            <LogoMark size={92} />
            <div className="mt-3 font-serif text-[34px] font-bold tracking-[0.12em] text-navy-900">{INSTITUTE.short}</div>
            <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-navy-700">{INSTITUTE.name}</div>
            <div className="mt-2 h-px w-48 bg-navy-900/40" />

            <div className="mt-10 font-mono text-[12px] uppercase tracking-[0.22em] text-navy-600">Protocollo {INSTITUTE.protocol}</div>
            <h1 className="mt-3 max-w-[560px] font-serif text-[40px] font-bold leading-[1.1] text-navy-900">{CERTIFICATE.title}</h1>

            <p className="mt-9 text-[15px] text-ink/70">Si certifica che il candidato</p>
            <div className="mt-2 border-b-2 border-navy-900/30 px-10 pb-1 font-serif text-[44px] font-bold italic text-navy-900">{data.name}</div>
            <p className="mt-6 max-w-[540px] text-[15px] leading-relaxed text-ink/80">{CERTIFICATE.body}</p>

            <div className="mt-8 grid w-full max-w-[560px] grid-cols-2 gap-4">
              <div className="rounded-lg border border-line bg-white/80 p-4">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy-600">Punteggio finale</div>
                <div className="mt-1 font-serif text-[46px] font-bold leading-none text-alert">{data.score.total}<span className="text-[22px] text-navy-600/60">/100</span></div>
                <div className="mt-1 font-mono text-[10.5px] text-navy-600">soglia di idoneità: {PASS_THRESHOLD}</div>
              </div>
              <div className="rounded-lg border border-line bg-white/80 p-4 text-left font-mono text-[12px] leading-[1.9] text-navy-900">
                <div><span className="text-navy-600">N. protocollo</span><br />{data.protocol}</div>
                <div className="mt-1"><span className="text-navy-600">Data valutazione</span><br />{data.date}</div>
              </div>
            </div>

            <div className="relative mt-12 flex w-full max-w-[560px] items-end justify-between">
              <div className="text-left">
                <div className="font-hand text-[38px] leading-none text-navy-800" style={{ transform: 'rotate(-4deg)' }}>A. Neurone</div>
                <div className="mt-1 h-px w-56 bg-navy-900/60" />
                <div className="mt-1 text-[12px] font-semibold text-navy-900">{CERTIFICATE.signatureLabel}</div>
                <div className="text-[11px] text-ink/60">{CERTIFICATE.signatureName}</div>
              </div>
              <div
                className="rounded-md border-[5px] border-alert px-5 py-1.5 font-serif text-[34px] font-bold uppercase tracking-[0.12em] text-alert/90"
                style={{ transform: 'rotate(-11deg)', maskImage: 'radial-gradient(circle at 30% 40%, #000 55%, rgba(0,0,0,.7))' }}
              >
                {REPORT.verdict}
              </div>
            </div>
          </div>

          <div className="absolute inset-x-[80px] bottom-[52px] text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-navy-600/70">
            {CERTIFICATE.satire}
          </div>
        </div>
      </div>
    </div>
  )
}
