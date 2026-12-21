import { motion } from 'framer-motion'

/** Distribuzione normale del QI (media 100, σ 15) con marker del candidato. */
export function BellCurve({ candidate }: { candidate: number }) {
  const W = 340
  const H = 150
  const pad = { l: 8, r: 8, t: 18, b: 30 }
  const x0 = 50
  const x1 = 150
  const xs = (v: number) => pad.l + ((v - x0) / (x1 - x0)) * (W - pad.l - pad.r)
  const pdf = (v: number) => Math.exp(-0.5 * ((v - 100) / 15) ** 2)
  const ys = (p: number) => H - pad.b - p * (H - pad.b - pad.t)
  const pts: [number, number][] = []
  for (let v = x0; v <= x1; v += 1) pts.push([xs(v), ys(pdf(v))])
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${xs(x1)},${H - pad.b} L${xs(x0)},${H - pad.b} Z`
  const cx = xs(candidate)
  const cy = ys(pdf(candidate))
  const left = pts.filter(([x]) => x <= cx)
  const redArea =
    `M${xs(x0)},${H - pad.b} ` + left.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + ` L${cx},${H - pad.b} Z`
  const ticks = [55, 70, 85, 100, 115, 130, 145]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Distribuzione dell'intelligenza nella popolazione con il candidato molto a sinistra">
      <defs>
        <linearGradient id="bc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a5ea3" stopOpacity=".35" />
          <stop offset="1" stopColor="#2a5ea3" stopOpacity=".04" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#bc)" />
      <motion.path d={line} fill="none" stroke="#12305f" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: 'easeOut' }} />
      <path d={redArea} fill="#c62a3a" fillOpacity=".28" />
      <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="#9aa8bd" strokeWidth="1" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={xs(t)} x2={xs(t)} y1={H - pad.b} y2={H - pad.b + 4} stroke="#9aa8bd" />
          <text x={xs(t)} y={H - pad.b + 15} fontSize="9" textAnchor="middle" fill="#5b6b85" fontFamily="JetBrains Mono, monospace">{t}</text>
        </g>
      ))}
      <line x1={xs(100)} x2={xs(100)} y1={ys(1)} y2={H - pad.b} stroke="#12305f" strokeDasharray="2 3" strokeOpacity=".5" />
      <text x={xs(100)} y={ys(1) - 5} fontSize="8.5" textAnchor="middle" fill="#12305f" fontFamily="JetBrains Mono, monospace">media</text>
      <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, type: 'spring', stiffness: 180, damping: 14 }}>
        <line x1={cx} x2={cx} y1={cy - 34} y2={H - pad.b} stroke="#c62a3a" strokeWidth="1.8" />
        <circle cx={cx} cy={cy} r="4.5" fill="#c62a3a" stroke="#fff" strokeWidth="1.5" />
        <rect x={cx - 4} y={cy - 52} width="104" height="19" rx="4" fill="#c62a3a" />
        <text x={cx + 48} y={cy - 39.5} fontSize="9.5" fill="#fff" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600">
          Candidato (stima)
        </text>
      </motion.g>
    </svg>
  )
}
