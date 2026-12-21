import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Eyebrow } from './ui'
import { MODULE_TITLES } from '../lib/modules'

export function QuestionFrame({
  number,
  total,
  module,
  title,
  prompt,
  children,
}: {
  number: number
  total: number
  module: number
  title: string
  prompt?: string
  children: ReactNode
}) {
  return (
    <div className="space-y-4">
      <div>
        <Eyebrow>
          Modulo {module} · Quesito {number} di {total}
        </Eyebrow>
        <div className="mt-0.5 text-[12.5px] font-medium text-navy-700">{MODULE_TITLES[module]} — {title}</div>
        {prompt && (
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-3 whitespace-pre-line font-serif text-[22px] font-bold leading-snug text-navy-900"
          >
            {prompt}
          </motion.h2>
        )}
      </div>
      {children}
    </div>
  )
}
