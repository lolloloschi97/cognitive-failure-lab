import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { APPOINTMENT, QUESTIONS, getCandidateName, INSTITUTE } from './config'
import type { AnswerRecord, Answers } from './lib/types'
import { computeIndicators, computeScore } from './lib/scoring'
import { MODULE_TITLES } from './lib/modules'
import { Shell } from './components/Shell'
import { Welcome } from './components/Welcome'
import { Identify } from './components/Identify'
import { Consent } from './components/Consent'
import { StandardQuestion } from './components/StandardQuestion'
import { SuitcaseQuestion } from './components/SuitcaseQuestion'
import { ClimateQuestion } from './components/ClimateQuestion'
import { RadioQuestion } from './components/RadioQuestion'
import { Processing } from './components/Processing'
import { Report, type ReportData } from './components/Report'
import { Appeal } from './components/Appeal'
import { Certificate } from './components/Certificate'
import { Notification } from './components/Notification'

type Step =
  | { t: 'welcome' }
  | { t: 'identify' }
  | { t: 'consent' }
  | { t: 'q'; i: number }
  | { t: 'processing' }
  | { t: 'report' }
  | { t: 'appeal' }
  | { t: 'certificate' }

const NOTIFY_AFTER = 'q6'

function makeProtocol() {
  const n = Math.floor(1000 + Math.random() * 8999)
  return `${INSTITUTE.protocol}/NI-${n}`
}

export default function App() {
  const preset = useMemo(getCandidateName, [])
  const [name, setName] = useState(preset)
  const [run, setRun] = useState(0) // cambia a ogni riavvio: azzera tutti i componenti
  const [step, setStep] = useState<Step>({ t: 'welcome' })
  const [answers, setAnswers] = useState<Answers>({})
  const [delta, setDelta] = useState<number | null>(null)
  const [notice, setNotice] = useState(false)
  const [protocol, setProtocol] = useState(makeProtocol)

  const restart = useCallback(() => {
    setAnswers({})
    setDelta(null)
    setNotice(false)
    setProtocol(makeProtocol())
    setName(preset)
    setStep({ t: 'welcome' })
    setRun((r) => r + 1)
    window.scrollTo({ top: 0 })
  }, [preset])

  const go = (s: Step) => {
    setStep(s)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }

  const record = (qid: string, a: AnswerRecord) => {
    setAnswers((prev) => {
      const before = computeScore(prev, false).total
      const next = { ...prev, [qid]: a }
      setDelta(computeScore(next, false).total - before)
      return next
    })
  }

  const nextQuestion = (i: number) => {
    if (QUESTIONS[i].id === NOTIFY_AFTER) setNotice(true)
    setDelta(null)
    go(i + 1 < QUESTIONS.length ? { t: 'q', i: i + 1 } : { t: 'processing' })
  }

  const provisional = computeScore(answers, false).total
  const final = useMemo(() => computeScore(answers, true), [answers])
  const report: ReportData = useMemo(
    () => ({
      name,
      protocol,
      date: new Date().toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' }),
      score: final,
      indicators: computeIndicators(answers, final.total),
    }),
    [name, protocol, final, answers],
  )

  const q = step.t === 'q' ? QUESTIONS[step.i] : null
  const inTest = step.t === 'q'
  const key = step.t === 'q' ? `q${step.i}` : step.t

  return (
    <Shell
      key={run}
      onRestart={restart}
      progress={inTest ? (step.i + 1) / QUESTIONS.length : step.t === 'processing' || step.t === 'report' ? 1 : step.t === 'consent' ? 0 : undefined}
      moduleLabel={q ? `Modulo ${q.module} · ${MODULE_TITLES[q.module]}` : step.t === 'report' ? 'Referto finale' : undefined}
      score={inTest ? provisional : null}
      scoreDelta={delta}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${run}-${key}`}
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -36 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {step.t === 'welcome' && <Welcome onStart={() => go({ t: 'identify' })} />}
          {step.t === 'identify' && <Identify initial={name} onSubmit={(n) => { setName(n); go({ t: 'consent' }) }} />}
          {step.t === 'consent' && <Consent onAccept={() => go({ t: 'q', i: 0 })} />}
          {q && q.kind === 'standard' && (
            <StandardQuestion q={q} number={step.t === 'q' ? step.i + 1 : 0} total={QUESTIONS.length} onAnswer={(a) => record(q.id, a)} onNext={() => nextQuestion((step as { i: number }).i)} />
          )}
          {q && q.kind === 'suitcase' && (
            <SuitcaseQuestion q={q} number={(step as { i: number }).i + 1} total={QUESTIONS.length} onAnswer={(a) => record(q.id, a)} onNext={() => nextQuestion((step as { i: number }).i)} />
          )}
          {q && q.kind === 'climate' && (
            <ClimateQuestion q={q} number={(step as { i: number }).i + 1} total={QUESTIONS.length} onAnswer={(a) => record(q.id, a)} onNext={() => nextQuestion((step as { i: number }).i)} />
          )}
          {q && q.kind === 'radio' && (
            <RadioQuestion q={q} number={(step as { i: number }).i + 1} total={QUESTIONS.length} onAnswer={(a) => record(q.id, a)} onNext={() => nextQuestion((step as { i: number }).i)} />
          )}
          {step.t === 'processing' && <Processing onDone={() => go({ t: 'report' })} />}
          {step.t === 'report' && (
            <Report data={report} onAppeal={() => go({ t: 'appeal' })} onCertificate={() => go({ t: 'certificate' })} onRestart={restart} />
          )}
          {step.t === 'appeal' && <Appeal onBack={() => go({ t: 'report' })} />}
          {step.t === 'certificate' && <Certificate data={report} onBack={() => go({ t: 'report' })} />}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {notice && <Notification text={APPOINTMENT.notification} seconds={APPOINTMENT.notificationSeconds} onClose={() => setNotice(false)} />}
      </AnimatePresence>
    </Shell>
  )
}
