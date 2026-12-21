import { motion } from 'framer-motion'
import { Paperclip } from 'lucide-react'
import { media } from '../lib/media'
import type { ExhibitDef } from '../config'

export function Photo({ file, caption, rotate = 0, tag, delay = 0, focus = '50% 0%' }: { file: string; caption?: string; rotate?: number; tag?: string; delay?: number; focus?: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18, rotate: rotate * 3, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 160, damping: 16 }}
      className="relative mx-auto w-[88%] rounded-md border border-line bg-white p-2 pb-3 shadow-[0_10px_24px_-12px_rgba(11,31,63,.45)]"
    >
      <Paperclip size={22} className="absolute -top-3 right-5 rotate-12 text-navy-600" aria-hidden />
      <img src={media(file)} alt={caption ?? ''} loading="lazy" style={{ objectPosition: focus }} className="h-[300px] w-full rounded-sm object-cover" />
      {(caption || tag) && (
        <figcaption className="mt-2 px-1 font-mono text-[10.5px] leading-snug text-navy-700">
          {tag && <span className="mr-1.5 font-semibold text-alert">{tag}</span>}
          {caption}
        </figcaption>
      )}
    </motion.figure>
  )
}

export function Exhibit({ def, tag, delay = 0.5 }: { def: ExhibitDef; tag?: string; delay?: number }) {
  if (def.kind === 'sticker') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.3, rotate: (def.rotate ?? 0) - 25 }}
        animate={{ opacity: 1, scale: 1, rotate: def.rotate ?? 0 }}
        transition={{ delay, type: 'spring', stiffness: 260, damping: 11 }}
        className="flex justify-center"
      >
        <img src={media(def.file)} alt="" className="h-40 w-auto drop-shadow-[0_8px_10px_rgba(11,31,63,.28)]" />
      </motion.div>
    )
  }
  return <Photo file={def.file} caption={def.caption} rotate={def.rotate} focus={def.focus} tag={tag} delay={delay} />
}
