/**
 * Effetti sonori sintetizzati con Web Audio: nessun file da caricare né licenze.
 * L'AudioContext nasce al primo gesto dell'utente (requisito dei browser mobile).
 */
import type { Tone } from './types'

const KEY = 'ieia-sound'
let ctx: AudioContext | null = null
let master: GainNode | null = null
let muted = typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'off'
const listeners = new Set<() => void>()

function ac(): AudioContext | null {
  if (muted) return null
  if (!ctx) {
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!C) return null
    ctx = new C()
    master = ctx.createGain()
    master.gain.value = 0.5
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

interface ToneOpts {
  f: number
  t?: number // inizio, secondi da ora
  d?: number // durata
  type?: OscillatorType
  v?: number // volume
  to?: number // frequenza finale (glissando)
  attack?: number
}

function tone(c: AudioContext, { f, t = 0, d = 0.15, type = 'sine', v = 0.2, to, attack = 0.008 }: ToneOpts) {
  const o = c.createOscillator()
  const g = c.createGain()
  const s = c.currentTime + t
  o.type = type
  o.frequency.setValueAtTime(f, s)
  if (to) o.frequency.exponentialRampToValueAtTime(to, s + d)
  g.gain.setValueAtTime(0.0001, s)
  g.gain.exponentialRampToValueAtTime(v, s + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, s + d)
  o.connect(g).connect(master!)
  o.start(s)
  o.stop(s + d + 0.05)
}

function noise(c: AudioContext, t: number, d: number, v: number, freq = 1200) {
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
  const src = c.createBufferSource()
  src.buffer = buf
  const filter = c.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = freq
  const g = c.createGain()
  g.gain.value = v
  src.connect(filter).connect(g).connect(master!)
  src.start(c.currentTime + t)
}

export const sfx = {
  /** Tocco su un bottone */
  tap() {
    const c = ac(); if (!c) return
    tone(c, { f: 620, d: 0.05, type: 'triangle', v: 0.1 })
  },
  /** Scelta di una risposta / elemento */
  select() {
    const c = ac(); if (!c) return
    tone(c, { f: 440, d: 0.07, type: 'triangle', v: 0.14 })
    tone(c, { f: 660, t: 0.05, d: 0.09, type: 'triangle', v: 0.12 })
  },
  /** Esito di una risposta, in base al tono del feedback */
  result(tn: Tone) {
    const c = ac(); if (!c) return
    if (tn === 'ok') {
      tone(c, { f: 523, d: 0.14, v: 0.16 })
      tone(c, { f: 784, t: 0.1, d: 0.3, v: 0.16 })
    } else if (tn === 'warn') {
      tone(c, { f: 392, d: 0.16, type: 'triangle', v: 0.18 })
      tone(c, { f: 330, t: 0.14, d: 0.26, type: 'triangle', v: 0.18 })
    } else {
      tone(c, { f: 196, d: 0.22, type: 'sawtooth', v: 0.14 })
      tone(c, { f: 147, t: 0.18, d: 0.4, type: 'sawtooth', v: 0.14 })
    }
  },
  /** Il sistema "forza" la decisione dell'utente */
  override() {
    const c = ac(); if (!c) return
    for (let i = 0; i < 3; i++) tone(c, { f: 150, t: i * 0.16, d: 0.12, type: 'square', v: 0.1 })
  },
  /** Bip di scansione */
  scan() {
    const c = ac(); if (!c) return
    tone(c, { f: 1200, d: 0.08, type: 'square', v: 0.06 })
    tone(c, { f: 1600, t: 0.12, d: 0.08, type: 'square', v: 0.06 })
  },
  /** Notifica WhatsApp-like */
  notify() {
    const c = ac(); if (!c) return
    tone(c, { f: 1175, d: 0.12, v: 0.18 })
    tone(c, { f: 1568, t: 0.11, d: 0.3, v: 0.18 })
  },
  /** Chiamata accettata */
  connect() {
    const c = ac(); if (!c) return
    tone(c, { f: 700, d: 0.06, v: 0.12 })
    tone(c, { f: 900, t: 0.07, d: 0.08, v: 0.12 })
  },
  /** Chiamata terminata / rifiutata */
  hangup() {
    const c = ac(); if (!c) return
    tone(c, { f: 480, d: 0.18, v: 0.14, to: 350 })
    tone(c, { f: 480, t: 0.24, d: 0.18, v: 0.14, to: 350 })
  },
  /** Battuta di conversazione (voce simulata) */
  blip(low = false) {
    const c = ac(); if (!c) return
    tone(c, { f: low ? 210 : 300, d: 0.09, type: 'triangle', v: 0.05, to: low ? 190 : 340 })
    tone(c, { f: low ? 240 : 360, t: 0.1, d: 0.09, type: 'triangle', v: 0.05 })
  },
  /** Riga di elaborazione */
  tick() {
    const c = ac(); if (!c) return
    noise(c, 0, 0.03, 0.12, 4000)
  },
  /** Timbro / colpo secco */
  thud() {
    const c = ac(); if (!c) return
    tone(c, { f: 110, d: 0.25, v: 0.35, to: 45 })
    noise(c, 0, 0.12, 0.25, 600)
  },
  /** Referto */
  verdict() {
    const c = ac(); if (!c) return
    tone(c, { f: 220, d: 0.5, type: 'sawtooth', v: 0.1 })
    tone(c, { f: 165, t: 0.35, d: 0.8, type: 'sawtooth', v: 0.1 })
    sfx.thud()
  },
}

/** Suoneria in loop: restituisce la funzione per fermarla. */
export function startRingtone(): () => void {
  let stopped = false
  const ring = () => {
    if (stopped) return
    const c = ac(); if (!c) return
    for (const t of [0, 0.5]) {
      tone(c, { f: 880, t, d: 0.4, v: 0.1, type: 'triangle' })
      tone(c, { f: 698, t, d: 0.4, v: 0.1, type: 'triangle' })
    }
    if ('vibrate' in navigator) navigator.vibrate?.([400, 100, 400])
  }
  ring()
  const id = setInterval(ring, 2200)
  return () => {
    stopped = true
    clearInterval(id)
    if ('vibrate' in navigator) navigator.vibrate?.(0)
  }
}

export function isMuted() {
  return muted
}

export function setMuted(m: boolean) {
  muted = m
  localStorage.setItem(KEY, m ? 'off' : 'on')
  listeners.forEach((l) => l())
}

export function subscribeMuted(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}
