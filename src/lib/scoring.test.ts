import assert from 'node:assert/strict'
import { QUESTIONS, HARD_CAP, PASS_THRESHOLD } from '../config'
import { computeScore } from './scoring'
import type { Answers, StandardQuestion } from './types'

// Genera tutte le strategie: ottimale, peggiore, casuale (molte volte)
const std = QUESTIONS.filter((q): q is StandardQuestion => q.kind === 'standard')
function build(pick: (q: StandardQuestion) => string): Answers {
  const a: Answers = {}
  for (const q of std) a[q.id] = { optionId: pick(q) }
  a.q8 = { items: ['piumino', 'guanti'] }
  a.q9 = { value: 24 }
  a.q10 = { value: 20 }
  return a
}

const best = build((q) => q.options.reduce((b, o) => (o.award > b.award ? o : b)).id)
const worst = build((q) => q.options.find((o) => o.award === 0)!.id)
const sBest = computeScore(best, true)
const sWorst = computeScore(worst, true)
console.log('migliore:', sBest.total, ' peggiore:', sWorst.total)
assert.ok(sBest.total < PASS_THRESHOLD, 'il migliore deve restare sotto soglia')
assert.ok(sBest.total <= HARD_CAP)
assert.ok(sBest.total > sWorst.total, 'il punteggio deve dipendere dalle risposte')

let max = 0
let min = 100
for (let i = 0; i < 5000; i++) {
  const a = build((q) => q.options[Math.floor(Math.random() * q.options.length)].id)
  const t = computeScore(a, true).total
  max = Math.max(max, t)
  min = Math.min(min, t)
  assert.ok(t < PASS_THRESHOLD)
}
console.log('5000 simulazioni casuali -> min', min, 'max', max, '(sempre < 60)')

// provvisorio: Q1 corretta = 8 punti
const p = computeScore({ q1: { optionId: 'c' } }, false)
assert.equal(p.total, 8)
console.log('OK')
