interface Props {
  size?: number
  light?: boolean
  className?: string
}

/** Logo IEIA: cervello stilizzato (due emisferi + sinapsi) in un esagono. */
export function LogoMark({ size = 44, light = false, className }: Props) {
  const stroke = light ? '#ffffff' : '#0b1f3f'
  const accent = light ? '#8fb4ee' : '#2a5ea3'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path d="M32 3 57 17.5v29L32 61 7 46.5v-29z" stroke={stroke} strokeWidth="2.2" />
      <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M31 17c-5-1-9 2-9 6-3 1-5 4-4 7-2 2-2 6 1 8-1 4 2 7 6 7 1 3 3 4 6 4" />
        <path d="M33 17c5-1 9 2 9 6 3 1 5 4 4 7 2 2 2 6-1 8 1 4-2 7-6 7-1 3-3 4-6 4" />
        <path d="M32 17v29" />
      </g>
      <g stroke={accent} strokeWidth="1.6" strokeLinecap="round">
        <path d="M32 26h-7M32 34h-9M32 40h-5M32 30h8M32 37h7" />
      </g>
      <g fill={accent}>
        <circle cx="25" cy="26" r="1.7" />
        <circle cx="23" cy="34" r="1.7" />
        <circle cx="40" cy="30" r="1.7" />
        <circle cx="39" cy="37" r="1.7" />
      </g>
    </svg>
  )
}

export function LogoLockup({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark size={40} light={light} />
      <div className="leading-tight">
        <div className={`font-serif text-lg font-bold tracking-wide ${light ? 'text-white' : 'text-navy-900'}`}>IEIA</div>
        <div className={`text-[9.5px] uppercase tracking-[0.14em] ${light ? 'text-navy-100/80' : 'text-navy-700/80'}`}>
          Istituto Europeo di Intelligenza Applicata
        </div>
      </div>
    </div>
  )
}
