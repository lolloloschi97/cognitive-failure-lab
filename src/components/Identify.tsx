import { useState } from 'react'
import { ArrowRight, IdCard } from 'lucide-react'
import { Button, Eyebrow } from './ui'

export function Identify({ initial, onSubmit }: { initial: string; onSubmit: (name: string) => void }) {
  const [first, setFirst] = useState(initial.split(' ')[0] ?? '')
  const [last, setLast] = useState(initial.split(' ').slice(1).join(' '))
  const ok = first.trim().length > 0 && last.trim().length > 0
  const field = 'mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[17px] text-ink outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20'

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (ok) onSubmit(`${first.trim()} ${last.trim()}`.replace(/\s+/g, ' ').slice(0, 40))
      }}
    >
      <div>
        <Eyebrow className="flex items-center gap-1.5"><IdCard size={13} /> Modulo IEIA-2026/A · Anagrafica</Eyebrow>
        <h2 className="mt-1 font-serif text-[26px] font-bold text-navy-900">Identificazione del candidato</h2>
        <p className="mt-1 text-[14.5px] text-ink/70">I dati servono esclusivamente alla redazione del referto e restano sul tuo dispositivo.</p>
      </div>
      <label className="block text-[13px] font-semibold text-navy-900">
        Nome
        <input className={field} value={first} onChange={(e) => setFirst(e.target.value)} autoComplete="given-name" autoCapitalize="words" enterKeyHint="next" maxLength={20} />
      </label>
      <label className="block text-[13px] font-semibold text-navy-900">
        Cognome
        <input className={field} value={last} onChange={(e) => setLast(e.target.value)} autoComplete="family-name" autoCapitalize="words" enterKeyHint="go" maxLength={20} />
      </label>
      <Button type="submit" disabled={!ok}>Continua <ArrowRight size={18} /></Button>
    </form>
  )
}
