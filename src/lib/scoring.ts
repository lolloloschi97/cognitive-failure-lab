import { HARD_CAP, QUESTIONS, SCORE_FLOOR, SCORING } from '../config'
import type { Answers, ScoreLine, ScoreResult, StandardQuestion } from './types'

const standard = QUESTIONS.filter((q): q is StandardQuestion => q.kind === 'standard')

/**
 * Calcola il punteggio.
 * - provvisorio (final=false): solo punti e penalità delle domande già risposte
 * - finale (final=true): coefficiente di affidabilità, penalità retroattive,
 *   riduzione del comitato e tetto massimo di sicurezza.
 */
export function computeScore(answers: Answers, final: boolean): ScoreResult {
  const lines: ScoreLine[] = []
  let earned = 0

  for (const q of standard) {
    const a = answers[q.id]
    if (!a?.optionId || q.points === 0) continue
    const opt = q.options.find((o) => o.id === a.optionId)
    if (!opt) continue
    if (opt.annulled) {
      lines.push({
        key: q.id,
        label: `Q${q.id.slice(1)} · ${q.title}`,
        value: 0,
        kind: 'annulled',
        note: `Risposta corretta annullata (−${q.points})`,
      })
      continue
    }
    const v = Math.round(q.points * opt.award * 10) / 10
    earned += v
    lines.push({ key: q.id, label: `Q${q.id.slice(1)} · ${q.title}`, value: v, kind: 'earned' })
  }

  let coefficient = 1
  let adjusted = earned
  if (final) {
    const delta = SCORING.selfAssessmentDelta[answers.q15?.optionId ?? 'c'] ?? 0
    coefficient = Math.round((SCORING.coefficientBase + delta) * 100) / 100
    adjusted = Math.round(earned * coefficient * 10) / 10
    lines.push({
      key: 'coef',
      label: `Coefficiente di affidabilità cognitiva ×${coefficient.toFixed(2)}`,
      value: Math.round((adjusted - earned) * 10) / 10,
      kind: 'coefficient',
    })
  }

  let penalties = 0
  for (const [qid, p] of Object.entries(SCORING.penalties)) {
    if (!answers[qid]) continue
    penalties += p.value
    lines.push({ key: `pen-${qid}`, label: p.label, value: -p.value, kind: 'penalty' })
  }

  if (final) {
    for (const r of SCORING.retroactive) {
      penalties += r.value
      lines.push({ key: r.key, label: r.label, value: -r.value, kind: 'penalty' })
    }
    penalties += SCORING.committee.value
    lines.push({ key: 'committee', label: SCORING.committee.label, value: -SCORING.committee.value, kind: 'committee' })
  }

  let total = Math.round(adjusted - penalties)
  total = final ? Math.min(HARD_CAP, Math.max(SCORE_FLOOR, total)) : Math.max(0, total)
  return { lines, earned, coefficient, adjusted, penalties, total }
}

export interface Indicator {
  key: string
  label: string
  value: number
  /** Gli indicatori "alti" sono quelli che il candidato impiega solo al lavoro */
  strong?: boolean
}

const picked = (answers: Answers, qid: string) => {
  const q = standard.find((s) => s.id === qid)
  const o = q?.options.find((x) => x.id === answers[qid]?.optionId)
  return o
}

export function computeIndicators(answers: Answers, finalScore: number): Indicator[] {
  const correctCount = ['q1', 'q2', 'q3'].filter((id) => picked(answers, id)?.correct).length
  const sweaterLost = answers.q8?.items?.includes('maglione')
  const q12 = picked(answers, 'q12')
  return [
    { key: 'teorica', label: 'Intelligenza teorica', value: 68 + correctCount * 6, strong: true },
    { key: 'credito', label: 'Competenze creditizie', value: Math.min(98, 91 + (answers.q13?.call === 'accept' ? 4 : 1) + (q12?.correct ? 0 : 2)), strong: true },
    { key: 'memoria', label: 'Memoria degli appuntamenti', value: 9 + (picked(answers, 'q14')?.correct ? 7 : 0) + (picked(answers, 'q6')?.correct ? 2 : 0) },
    { key: 'whatsapp', label: 'Comprensione dei messaggi WhatsApp', value: 11 + (picked(answers, 'q5')?.correct ? 5 : 0) },
    { key: 'clima', label: 'Preparazione climatica', value: sweaterLost ? 6 : 12 + (picked(answers, 'q7')?.correct ? 4 : 0) },
    { key: 'empatia', label: 'Empatia termica verso i passeggeri', value: 5 + (picked(answers, 'q11')?.correct ? 7 : 0) },
    { key: 'volume', label: 'Consapevolezza del volume dell\'autoradio', value: 3 + (picked(answers, 'q11')?.correct ? 2 : 0) },
    { key: 'autonomia', label: 'Capacità di condurre una vita autonoma', value: finalScore },
  ]
}
