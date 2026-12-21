import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import type { Tone } from '../lib/types'
import { sfx } from '../lib/sound'

export function cx(...a: (string | false | null | undefined)[]) {
  return a.filter(Boolean).join(' ')
}

export function Button({
  variant = 'primary',
  className,
  children,
  onClick,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' | 'light' }) {
  const styles = {
    primary: 'bg-navy-900 text-white shadow-[0_8px_20px_-8px_rgba(11,31,63,.7)] active:bg-navy-800 disabled:bg-navy-900/30 disabled:shadow-none',
    ghost: 'bg-white text-navy-900 border border-line active:bg-navy-50 disabled:opacity-40',
    danger: 'bg-alert text-white shadow-[0_8px_20px_-8px_rgba(198,42,58,.7)] active:brightness-90',
    light: 'bg-white text-navy-900 active:bg-navy-50',
  }[variant]
  return (
    <button
      {...rest}
      onClick={(e) => {
        sfx.tap()
        onClick?.(e)
      }}
      className={cx(
        'min-h-14 w-full rounded-xl px-5 py-3.5 text-[15.5px] font-semibold tracking-wide transition-all duration-150 active:scale-[.985] disabled:cursor-not-allowed flex items-center justify-center gap-2',
        styles,
        className,
      )}
    >
      {children}
    </button>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(11,31,63,.04),0_12px_32px_-18px_rgba(11,31,63,.25)]', className)}>
      {children}
    </div>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('font-mono text-[10.5px] uppercase tracking-[0.16em] text-navy-600', className)}>{children}</div>
  )
}

export const toneStyles: Record<Tone, { box: string; text: string; label: string }> = {
  ok: { box: 'bg-ok-soft border-ok/30', text: 'text-ok', label: 'Osservazione del comitato' },
  warn: { box: 'bg-warn-soft border-warn/30', text: 'text-warn', label: 'Nota del comitato' },
  bad: { box: 'bg-alert-soft border-alert/30', text: 'text-alert', label: 'Anomalia rilevata' },
}

export function ToneIcon({ tone, size = 18 }: { tone: Tone; size?: number }) {
  if (tone === 'ok') return <CheckCircle2 size={size} />
  if (tone === 'warn') return <AlertTriangle size={size} />
  return <XCircle size={size} />
}

export function FeedbackBox({ tone, children, label }: { tone: Tone; children: ReactNode; label?: string }) {
  const t = toneStyles[tone]
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={cx('rounded-xl border p-4', t.box)}
    >
      <div className={cx('mb-1.5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]', t.text)}>
        <ToneIcon tone={tone} size={15} /> {label ?? t.label}
      </div>
      <div className="text-[14.5px] leading-relaxed text-ink">{children}</div>
    </motion.div>
  )
}

export function Stamp({ children, className, rotate = -8 }: { children: ReactNode; className?: string; rotate?: number }) {
  return (
    <div
      style={{ transform: `rotate(${rotate}deg)` }}
      className={cx(
        'inline-block rounded-md border-[3px] border-alert px-3 py-1 font-serif text-xl font-bold uppercase tracking-[0.12em] text-alert/90 [mask-image:radial-gradient(circle_at_30%_40%,#000_55%,rgba(0,0,0,.75))]',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Meter({
  label,
  value,
  strong,
  delay = 0,
  danger,
}: {
  label: string
  value: number
  strong?: boolean
  delay?: number
  danger?: boolean
}) {
  const critical = !strong && value < 25
  const color = strong ? 'bg-navy-700' : critical || danger ? 'bg-alert' : 'bg-warn'
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
        <span className="font-medium text-ink">{label}</span>
        <span className={cx('font-mono text-[13px] font-medium tabular-nums', strong ? 'text-navy-700' : 'text-alert')}>{value}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-navy-50">
        <motion.div
          className={cx('h-full rounded-full', color)}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
