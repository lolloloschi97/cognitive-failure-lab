export type Tone = 'ok' | 'warn' | 'bad'

export interface ChatMessage {
  from: string
  text: string
  time?: string
}

export interface QuestionOption {
  id: string
  label: string
  /** Risposta teoricamente corretta (solo informativo, usata dagli indicatori) */
  correct?: boolean
  /** Frazione (0..1) dei punti della domanda assegnata a questa risposta */
  award: number
  /** Il punteggio viene annullato dal comitato: mostra il timbro "ANNULLATO" */
  annulled?: boolean
  tone: Tone
  feedback: string
}

export interface BaseQuestion {
  id: string
  module: number
  title: string
}

export interface StandardQuestion extends BaseQuestion {
  kind: 'standard'
  prompt: string
  /** Punti massimi realmente assegnabili */
  points: number
  chat?: { title: string; messages: ChatMessage[]; footnote?: string }
  /** Se presente, la domanda viene interrotta da una chiamata in arrivo */
  interruption?: boolean
  options: QuestionOption[]
}

export interface SuitcaseItem {
  id: string
  label: string
  icon: string
  note?: string
}

export interface SuitcaseQuestion extends BaseQuestion {
  kind: 'suitcase'
  prompt: string
  items: SuitcaseItem[]
  protectedItemId: string
}

export interface ClimateQuestion extends BaseQuestion {
  kind: 'climate'
  prompt: string
  scenario: string
  min: number
  max: number
  forcedValue: number
  start: number
}

export interface RadioQuestion extends BaseQuestion {
  kind: 'radio'
  prompt: string
  scenario: string
  forcedValue: number
}

export type Question = StandardQuestion | SuitcaseQuestion | ClimateQuestion | RadioQuestion

export interface AnswerRecord {
  optionId?: string
  items?: string[]
  value?: number
  call?: 'accept' | 'reject'
}
export type Answers = Record<string, AnswerRecord>

export interface ScoreLine {
  key: string
  label: string
  /** Punti (positivi o negativi) */
  value: number
  kind: 'earned' | 'annulled' | 'penalty' | 'committee' | 'coefficient'
  note?: string
}

export interface ScoreResult {
  lines: ScoreLine[]
  earned: number
  coefficient: number
  adjusted: number
  penalties: number
  total: number
}
