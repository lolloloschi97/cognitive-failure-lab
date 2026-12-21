/**
 * CONFIGURAZIONE CENTRALIZZATA
 * Qui si modificano nome del candidato, testi, domande, feedback e punteggi.
 * Il nome si può anche passare via URL:  https://…/?nome=Mario%20Rossi
 */
import type { Question, ChatMessage } from './lib/types'

/** Se vuoto, il nome viene chiesto all'inizio. Il parametro ?nome= lo precompila. */
export const CANDIDATE_NAME_DEFAULT = ''

export function getCandidateName(): string {
  try {
    const p = new URLSearchParams(window.location.search).get('nome')
    if (p && p.trim()) return p.trim().slice(0, 40)
  } catch {
    /* ignore */
  }
  return CANDIDATE_NAME_DEFAULT
}

export const INSTITUTE = {
  name: 'Istituto Europeo di Intelligenza Applicata',
  short: 'IEIA',
  title: 'Test di idoneità alla vita autonoma',
  subtitle: 'Intelligenza teorica, stupidità applicata.',
  protocol: 'IEIA-2026',
  protocolLong: 'IEIA-2026 – Valutazione straordinaria delle capacità cognitive residue',
}

export const PASS_THRESHOLD = 60
/** Tetto di sicurezza: il punteggio finale non può mai superare questo valore */
export const HARD_CAP = 47
export const SCORE_FLOOR = 6

export const APPOINTMENT = {
  notification:
    'Promemoria: appuntamento con il comitato scientifico, venerdì 15 gennaio 2027, ore 19:30, presso l\'ingresso del municipio.',
  notificationSeconds: 6,
  question:
    'Durante la valutazione ti è stato comunicato un appuntamento con il comitato scientifico. Quando e dove devi presentarti?',
  options: [
    { id: 'a', label: 'Venerdì 15 gennaio 2027, ore 19:30, ingresso del municipio.', correct: true },
    { id: 'b', label: 'Sabato 16 gennaio 2027, ore 20:30, ingresso del municipio.' },
    { id: 'c', label: 'Venerdì 15 gennaio 2027, ore 21:00, davanti al cinema.' },
    { id: 'd', label: 'Raga, ma cosa c\'era?' },
  ],
}

export const WELCOME = {
  lead:
    'Sei stato selezionato per una valutazione straordinaria delle tue capacità cognitive, a seguito di ripetute segnalazioni da parte del tuo gruppo sociale.',
  body:
    'Il presente test ha l\'obiettivo di determinare se il candidato possieda i requisiti minimi per condurre una vita autonoma senza supervisione.',
  duration: '9 minuti',
  cta: 'Inizia la valutazione',
  candidateIQ: 58,
}

export const CONSENT = {
  title: 'Consenso informato',
  intro: 'Prima di procedere, il candidato è tenuto a dichiarare di aver compreso e accettato le seguenti condizioni.',
  items: [
    'Accetto che i risultati possano compromettere la mia reputazione.',
    'Dichiaro di possedere almeno un neurone funzionante.',
    'Autorizzo il comitato scientifico a utilizzare i miei precedenti comportamentali.',
    'Comprendo che il superamento del test non è garantito, nemmeno rispondendo correttamente.',
  ],
  accept: 'Accetto e procedo',
  refuse: 'Rifiuto la valutazione',
  refusal: 'Il rifiuto della valutazione costituisce già un indicatore di inadeguatezza cognitiva.',
  refusalBack: 'Riconsidero la decisione',
}

const chat4: ChatMessage[] = [
  { from: 'Amico 1', text: 'Raga, sabato cena alle 20:30.', time: '18:02' },
  { from: 'Amico 2', text: 'Perfetto.', time: '18:04' },
  { from: 'Amico 3', text: 'Confermato.', time: '18:05' },
  { from: 'Amico 1', text: 'Ci troviamo al ristorante alle 20:30.', time: '18:20' },
  { from: 'Amico 2', text: 'Ricordatevi, sabato!', time: '18:41' },
]

export const QUESTIONS: Question[] = [
  /* ───────── MODULO 1 ───────── */
  {
    kind: 'standard',
    id: 'q1',
    module: 1,
    title: 'Sequenze numeriche',
    prompt: 'Completa la sequenza:\n2, 4, 8, 16, ?',
    points: 8,
    options: [
      { id: 'a', label: '24', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato ha interpretato la sequenza in modo creativo. La creatività non è oggetto della presente valutazione.' },
      { id: 'b', label: '30', award: 0, tone: 'bad', feedback: 'Risposta errata. Non è stato possibile individuare alcuna relazione numerica tra la sequenza e la risposta fornita.' },
      { id: 'c', label: '32', correct: true, award: 1, tone: 'ok', feedback: 'Il soggetto dimostra capacità logiche teoriche. Resta da verificare la loro applicazione nella vita reale.' },
      { id: 'd', label: '64', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato ha saltato un passaggio, come già osservato in altri contesti.' },
    ],
  },
  {
    kind: 'standard',
    id: 'q2',
    module: 1,
    title: 'Ragionamento matematico',
    prompt: 'Una racchetta e una pallina costano complessivamente 1,10 €. La racchetta costa 1 € più della pallina. Quanto costa la pallina?',
    points: 8,
    options: [
      { id: 'a', label: '0,10 €', award: 0, tone: 'bad', feedback: 'Risposta intuitiva ma errata. Il comitato nota una tendenza a rispondere prima di aver terminato di leggere.' },
      { id: 'b', label: '0,05 €', correct: true, award: 1, tone: 'ok', feedback: 'Risposta corretta. Il soggetto padroneggia le operazioni quando dispone di un contesto creditizio sufficientemente stimolante.' },
      { id: 'c', label: '0,15 €', award: 0, tone: 'bad', feedback: 'Risposta errata. Per eccesso di prudenza, il comitato non commenta ulteriormente.' },
      { id: 'd', label: '0,01 €', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato sembra avere una visione molto ottimistica dei prezzi delle racchette.' },
    ],
  },
  {
    kind: 'standard',
    id: 'q3',
    module: 1,
    title: 'Ragionamento temporale',
    prompt: 'Se oggi è mercoledì, quale giorno sarà tra 10 giorni?',
    points: 6,
    options: [
      { id: 'a', label: 'Venerdì', award: 0, tone: 'bad', feedback: 'Risposta errata. Venerdì è, tra l\'altro, il giorno dell\'appuntamento che il candidato non ricorderà.' },
      { id: 'b', label: 'Sabato', correct: true, award: 1, tone: 'ok', feedback: 'Sorprendente. Il soggetto sembra conoscere il funzionamento del calendario.' },
      { id: 'c', label: 'Domenica', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato sembra aver contato il giorno di partenza, come con le scadenze dei finanziamenti altrui.' },
      { id: 'd', label: 'Lunedì', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato ha comunque dimostrato di conoscere l\'esistenza dei giorni della settimana.' },
    ],
  },

  /* ───────── MODULO 2 ───────── */
  {
    kind: 'standard',
    id: 'q4',
    module: 2,
    title: 'Comprensione del testo',
    prompt: 'Oggi è sabato, sono le 19:45.\nQual è il comportamento più appropriato?',
    points: 6,
    chat: { title: 'Cena sabato', messages: chat4, footnote: 'Oggi è sabato · ore 19:45' },
    options: [
      { id: 'a', label: 'Prepararsi per andare a cena.', correct: true, award: 0, annulled: true, tone: 'warn', feedback: 'Risposta teoricamente corretta, ma incompatibile con lo storico comportamentale del candidato. Punteggio annullato.' },
      { id: 'b', label: 'Scrivere: "Raga, ma è oggi?"', award: 0, tone: 'bad', feedback: 'Risposta coerente con lo storico. Incoerente con la lettura del messaggio inviato 25 minuti fa e del precedente, e del precedente ancora.' },
      { id: 'c', label: 'Scrivere: "Ma cosa c\'era oggi?"', award: 0, tone: 'bad', feedback: 'Il candidato ha utilizzato l\'imperfetto per un evento che deve ancora avvenire. Il comitato prende nota, con una certa ammirazione.' },
      { id: 'd', label: 'Chiedere se qualcuno vuole organizzare qualcosa.', award: 0, tone: 'bad', feedback: 'Risposta di rara originalità. Il candidato sta proponendo una cena a 45 minuti da una cena già prevista.' },
    ],
  },
  {
    kind: 'standard',
    id: 'q5',
    module: 2,
    title: 'Comprensione di informazioni esplicite',
    prompt: 'Quale informazione è ancora necessario chiedere?',
    points: 5,
    chat: { title: 'Cinema', messages: [{ from: 'Amico', text: 'Ci vediamo alle 21:00 davanti al cinema.', time: '17:12' }] },
    options: [
      { id: 'a', label: 'L\'orario.', award: 0, tone: 'bad', feedback: 'L\'orario è presente nel messaggio, alla riga uno, in cifre. Il comitato ha verificato più volte.' },
      { id: 'b', label: 'Il luogo.', award: 0, tone: 'bad', feedback: 'Il luogo è presente nel messaggio, nella stessa frase dell\'orario. Il comitato ha verificato più volte.' },
      { id: 'c', label: 'Entrambe.', award: 0, tone: 'bad', feedback: 'Risposta in linea con lo storico del candidato. Il comitato la registra come "risposta di default".' },
      { id: 'd', label: 'Nessuna.', correct: true, award: 1, tone: 'ok', feedback: 'Risposta corretta. Rimane inspiegabile il motivo per cui il candidato continui a richiedere informazioni presenti nel messaggio immediatamente precedente.' },
    ],
  },
  {
    kind: 'standard',
    id: 'q6',
    module: 2,
    title: 'Memoria a lungo termine',
    prompt: 'Il gruppo WhatsApp discute dello stesso appuntamento da 14 giorni.\nQual è il numero minimo di giorni necessario affinché il candidato venga a conoscenza dell\'evento?',
    points: 3,
    options: [
      { id: 'a', label: '1 giorno.', correct: true, award: 1, tone: 'warn', feedback: 'Risposta ottimistica e teoricamente ammissibile. Nessun precedente la conferma.' },
      { id: 'b', label: '7 giorni.', award: 0, tone: 'bad', feedback: 'Stima generosa. Il comitato apprezza la fiducia, ma non i dati.' },
      { id: 'c', label: '14 giorni.', award: 0, tone: 'bad', feedback: 'Risposta ragionevole per una persona che legge i messaggi. Il campione, tuttavia, non è rappresentativo.' },
      { id: 'd', label: 'Il giorno successivo all\'evento.', award: 0, tone: 'bad', feedback: 'Risposta in linea con le osservazioni sul campo. Il comitato registra, con sconforto, un\'insolita onestà.' },
    ],
  },

  /* ───────── MODULO 3 ───────── */
  {
    kind: 'standard',
    id: 'q7',
    module: 3,
    title: 'Preparazione alla montagna',
    prompt: 'Devi trascorrere un weekend in montagna. La temperatura prevista è -5 °C.\nCosa metti in valigia?',
    points: 5,
    options: [
      { id: 'a', label: 'Due maglioni e un piumino.', correct: true, award: 0, annulled: true, tone: 'warn', feedback: 'Risposta corretta, ma non supportata dalle evidenze storiche. Il comitato sospetta un tentativo di manipolazione del test.' },
      { id: 'b', label: 'Una felpa leggera.', award: 0.5, tone: 'warn', feedback: 'Risposta insufficiente ma coerente con il profilo. Parziale riconoscimento per la coerenza.' },
      { id: 'c', label: 'Tre magliette.', award: 0, tone: 'bad', feedback: 'Il candidato ha previsto una quantità di magliette adeguata a un clima che non è quello previsto.' },
      { id: 'd', label: 'Niente, tanto qualcosa troverò.', award: 0, tone: 'bad', feedback: 'Risposta sincera e perfettamente coerente con gli archivi. Il comitato la colloca nella categoria "fiducia nel prossimo".' },
    ],
  },
  {
    kind: 'suitcase',
    id: 'q8',
    module: 3,
    title: 'Simulazione della valigia',
    prompt: 'Prepara la valigia per un weekend invernale in montagna. Seleziona gli oggetti da portare.',
    protectedItemId: 'maglione',
    items: [
      { id: 'maglione', label: 'Maglione', icon: 'layers' },
      { id: 'piumino', label: 'Piumino', icon: 'snowflake' },
      { id: 'costume', label: 'Costume da bagno', icon: 'waves', note: 'Il comitato prende atto dell\'ottimismo termico.' },
      { id: 'caricabatterie', label: 'Caricabatterie', icon: 'battery' },
      { id: 'occhiali', label: 'Occhiali da sole', icon: 'glasses' },
      { id: 'maglietta', label: 'Maglietta', icon: 'shirt' },
      { id: 'guanti', label: 'Guanti', icon: 'hand' },
      { id: 'documenti', label: 'Documenti', icon: 'file' },
    ],
  },
  /* ───────── MODULO 4 ───────── */
  {
    kind: 'climate',
    id: 'q9',
    module: 4,
    title: 'Simulatore del climatizzatore',
    prompt: 'Imposta una temperatura confortevole per tutti.',
    scenario: 'Temperatura esterna: 32 °C. In macchina sono presenti quattro passeggeri.',
    min: 16,
    max: 30,
    start: 23,
    forcedValue: 16,
  },
  {
    kind: 'radio',
    id: 'q10',
    module: 4,
    title: 'Test di sensibilità uditiva',
    prompt: 'Regola il volume della musica.',
    scenario: 'Quattro passeggeri stanno cercando di conversare.',
    forcedValue: 100,
  },
  {
    kind: 'standard',
    id: 'q11',
    module: 4,
    title: 'Problem solving automobilistico',
    prompt: 'I passeggeri della tua automobile lamentano freddo e difficoltà a conversare a causa della musica.\nQual è la soluzione più appropriata?',
    points: 5,
    options: [
      { id: 'a', label: 'Alzare la temperatura e abbassare il volume.', correct: true, award: 1, tone: 'warn', feedback: 'Soluzione corretta, mai documentata durante le osservazioni sul campo.' },
      { id: 'b', label: 'Alzare ulteriormente il volume.', award: 0, tone: 'bad', feedback: 'I passeggeri non sentiranno più le proprie lamentele. Problema non risolto.' },
      { id: 'c', label: 'Consigliare ai passeggeri di portarsi un maglione.', award: 0, tone: 'bad', feedback: 'Lo stesso maglione che il candidato dimentica sistematicamente?' },
      { id: 'd', label: 'Sostenere che in macchina si sta benissimo.', award: 0, tone: 'bad', feedback: 'Rilevata una significativa divergenza dalla realtà percepita dai passeggeri.' },
    ],
  },

  /* ───────── MODULO 5 ───────── */
  {
    kind: 'standard',
    id: 'q12',
    module: 5,
    title: 'Gestione delle priorità',
    prompt: 'Sei in macchina con quattro amici, diretti a una cena.\nTi chiama un cliente per informazioni su un finanziamento.\nQuanto dovrebbe durare la telefonata?',
    points: 4,
    options: [
      { id: 'a', label: '30 secondi.', correct: true, award: 1, tone: 'warn', feedback: 'Risposta ideale. Il comitato ne prende atto come ipotesi di lavoro priva di riscontri.' },
      { id: 'b', label: '2 minuti.', award: 0.5, tone: 'warn', feedback: 'Stima prudente. I dati storici suggeriscono che "2 minuti" siano da intendersi come unità di misura locale.' },
      { id: 'c', label: 'Tutto il viaggio.', award: 0, tone: 'bad', feedback: 'Risposta coerente con le osservazioni. I quattro passeggeri hanno ormai acquisito competenze di base in materia di tassi.' },
      { id: 'd', label: 'Fino all\'erogazione del finanziamento.', award: 0, tone: 'bad', feedback: 'Il candidato ha rilevato una priorità che il resto del gruppo non ha rilevato.' },
    ],
  },
  {
    kind: 'standard',
    id: 'q13',
    module: 5,
    title: 'Gestione delle interruzioni',
    prompt: 'Se cinque macchine producono cinque oggetti in cinque minuti, quanto impiegano cento macchine a produrre cento oggetti?',
    points: 6,
    interruption: true,
    options: [
      { id: 'a', label: '5 minuti.', correct: true, award: 1, tone: 'ok', feedback: 'Risposta corretta. Notevole, considerata l\'interruzione. Il comitato non esclude che sia stata una coincidenza.' },
      { id: 'b', label: '20 minuti.', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato ha moltiplicato qualcosa, senza chiarire cosa.' },
      { id: 'c', label: '100 minuti.', award: 0, tone: 'bad', feedback: 'Risposta errata. Il candidato ha trattato la domanda come una pratica: più è grande, più dura.' },
      { id: 'd', label: '500 minuti.', award: 0, tone: 'bad', feedback: 'Risposta errata, ma di grande respiro. Il comitato nota la tendenza a pensare in grande, in particolare agli importi.' },
    ],
  },

  /* ───────── MODULO 6 ───────── */
  {
    kind: 'standard',
    id: 'q14',
    module: 6,
    title: 'Memoria dell\'appuntamento',
    prompt: APPOINTMENT.question,
    points: 6,
    options: [
      { id: 'a', label: APPOINTMENT.options[0].label, correct: true, award: 1, tone: 'warn', feedback: 'Il candidato ha dimostrato di poter ricordare un appuntamento quando sottoposto a supervisione scientifica. L\'autonomia rimane da dimostrare.' },
      { id: 'b', label: APPOINTMENT.options[1].label, award: 0, tone: 'bad', feedback: 'Risposta errata. Giorno, ora e data sbagliati: un risultato strutturato.' },
      { id: 'c', label: APPOINTMENT.options[2].label, award: 0, tone: 'bad', feedback: 'Il candidato ha fuso due eventi distinti. Il cinema, comunque, era stato richiesto due volte.' },
      { id: 'd', label: APPOINTMENT.options[3].label, award: 0, tone: 'bad', feedback: 'Risposta di assoluta fedeltà allo storico. Il comitato non può che riconoscere la coerenza.' },
    ],
  },
  {
    kind: 'standard',
    id: 'q15',
    module: 6,
    title: 'Autovalutazione',
    prompt: 'Alla luce delle prove sostenute, come valuti la tua intelligenza?',
    points: 0,
    options: [
      { id: 'a', label: 'Superiore alla media.', award: 0, tone: 'bad', feedback: 'Eccesso di fiducia rilevato. Il coefficiente di affidabilità cognitiva viene ridotto per buona misura.' },
      { id: 'b', label: 'Nella media.', award: 0, tone: 'warn', feedback: 'Autovalutazione modesta e, per una volta, non del tutto errata nella direzione.' },
      { id: 'c', label: 'Inferiore alla media.', award: 0, tone: 'warn', feedback: 'Autovalutazione accolta con favore. Si segnala che il comitato non la considerava necessaria, ma la utilizza volentieri.' },
      { id: 'd', label: 'Dipende se si tratta di lavoro o vita privata.', award: 0, tone: 'warn', feedback: 'Risposta tecnicamente accurata. È proprio questo, secondo il comitato, il nucleo del problema.' },
    ],
  },
]

/* ───────── CHIAMATA IN ARRIVO (Q13) ───────── */
export const CALL = {
  interruptAfterMs: 3500,
  caller: 'Cliente — Pratica finanziamento urgente',
  conversation: [
    { who: 'Cliente', text: 'Buonasera, scusi l\'orario. Volevo sapere a che punto è la pratica.' },
    { who: 'Candidato', text: 'Nessun problema, ho tutto sotto controllo. Le mando subito la simulazione aggiornata.' },
    { who: 'Cliente', text: 'Perfetto. Possiamo anche rivedere il piano di ammortamento?' },
    { who: 'Candidato', text: 'Certamente, mi dica pure. Ho tutto il tempo.' },
  ],
  acceptMessage: 'Il candidato ha nuovamente sacrificato la propria vita sociale per una pratica di finanziamento.',
  rejectMessage: 'Comportamento anomalo rispetto al profilo professionale. Possibile errore di rilevazione.',
}

/* ───────── PENALITÀ, COEFFICIENTI E INTERVENTI DEL COMITATO ───────── */
export const SCORING = {
  /** Penalità collegate a una domanda: si applicano a prescindere dalla risposta */
  penalties: {
    q8: { label: 'Maglione dimenticato', value: 4 },
    q9: { label: 'Manomissione del climatizzatore', value: 3 },
    q10: { label: 'Discrepanza volume dichiarato/osservato', value: 3 },
  } as Record<string, { label: string; value: number }>,
  /** Applicate in fase di elaborazione, mai prima */
  retroactive: [
    { key: 'retro1', label: 'Penalità retroattiva — Modulo 2 (storico WhatsApp)', value: 2 },
    { key: 'retro2', label: 'Penalità retroattiva — Modulo 3 (storico maglioni)', value: 2 },
  ],
  committee: { label: 'Riduzione discrezionale del comitato scientifico', value: 5 },
  /** Coefficiente di affidabilità cognitiva applicato ai punti guadagnati */
  coefficientBase: 0.8,
  /** q15 → variazione del coefficiente */
  selfAssessmentDelta: { a: -0.15, b: 0, c: 0, d: 0 } as Record<string, number>,
}

/* ───────── ELABORAZIONE ───────── */
export const PROCESSING_LINES: { text: string; tone: 'info' | 'ok' | 'bad' }[] = [
  { text: 'Analisi delle risposte in corso...', tone: 'info' },
  { text: 'Ricerca di attività cerebrale...', tone: 'info' },
  { text: 'Individuato un neurone operativo.', tone: 'ok' },
  { text: 'Tentativo di connessione con il secondo neurone...', tone: 'info' },
  { text: 'Connessione non riuscita.', tone: 'bad' },
  { text: 'Consultazione dello storico WhatsApp...', tone: 'info' },
  { text: 'Verifica dei maglioni dimenticati...', tone: 'bad' },
  { text: 'Analisi delle temperature registrate nell\'abitacolo...', tone: 'bad' },
  { text: 'Consultazione straordinaria del comitato scientifico...', tone: 'info' },
  { text: 'Applicazione delle penalità retroattive...', tone: 'bad' },
  { text: 'Referto completato.', tone: 'ok' },
]
export const PROCESSING_STEP_MS = 950

/* ───────── REFERTO ───────── */
export const REPORT = {
  verdict: 'NON IDONEO',
  diagnosis:
    'Il soggetto presenta capacità intellettive potenzialmente superiori alla media, prevalentemente impiegate per finalità creditizie. Al di fuori dell\'ambiente professionale si osserva una significativa discontinuità nell\'applicazione delle suddette capacità.',
  prescriptions: [
    'Utilizzo obbligatorio di un calendario.',
    'Dotazione minima di due maglioni.',
    'Limitatore elettronico dell\'autoradio.',
    'Supervisione esterna del climatizzatore.',
    'Lettura integrale dei messaggi WhatsApp prima di formulare domande.',
  ],
  prognosis: 'Riservata, ma compatibile con il mantenimento delle amicizie esistenti.',
  appealCta: 'Contesta il risultato',
  certificateCta: 'Certificato di non idoneità',
  restartCta: 'Riavvia il test',
}

export const APPEAL = {
  intro: 'Per presentare ricorso è necessario partecipare all\'appuntamento comunicato durante il test.',
  ask: 'Indica nuovamente data, ora e luogo.',
  rejected: 'Ricorso respinto. Il comitato scientifico ha già esaurito le proprie risorse cognitive.',
}

export const CERTIFICATE = {
  title: 'Certificato di non idoneità alla vita autonoma',
  body:
    'Il comitato scientifico dell\'Istituto Europeo di Intelligenza Applicata certifica che il candidato indicato ha sostenuto la valutazione straordinaria IEIA-2026 senza raggiungere la soglia minima di idoneità.',
  satire: 'Documento satirico a scopo ricreativo. L\'IEIA è un istituto fittizio. Nessun neurone è stato maltrattato.',
  signatureLabel: 'Il Comitato Scientifico',
  signatureName: 'Prof. Dott. A. Neurone, Presidente',
}

/* ───────── MATERIALE FOTOGRAFICO ─────────
 * Le immagini stanno in public/media (versioni ottimizzate di /img).
 * kind 'photo' = reperto con didascalia; 'sticker' = sticker senza sfondo. */
export interface ExhibitDef {
  file: string
  kind: 'photo' | 'sticker'
  caption?: string
  rotate?: number
  /** object-position del ritaglio (es. '50% 30%') per centrare il soggetto */
  focus?: string
}

/** Mostrati nel feedback (o a fine interazione) della domanda indicata. */
export const EXHIBITS: Record<string, ExhibitDef> = {
  q4: { file: 'sticker4.webp', kind: 'sticker', rotate: -6 },
  q5: { file: 'img7.jpg', kind: 'photo', rotate: 2, focus: '50% 14%', caption: 'Soggetto durante la lettura di un messaggio contenente orario e luogo.' },
  q6: { file: 'sticker1.webp', kind: 'sticker', rotate: 5 },
  q7: { file: 'img10.jpg', kind: 'photo', rotate: -2, caption: 'Equipaggiamento montano di riferimento, fornito dal comitato.' },
  q8: { file: 'img2.jpg', kind: 'photo', rotate: 2, focus: '50% 36%', caption: 'Unico maglione mai documentato in condizioni di utilizzo.' },
  q9: { file: 'img4.jpg', kind: 'photo', rotate: -2, caption: 'Passeggero 4 al termine dell\'adeguamento termico.' },
  q10: { file: 'img5.jpg', kind: 'photo', rotate: 2, caption: 'Passeggeri durante la fase di conversazione.' },
  q11: { file: 'img14.jpg', kind: 'photo', rotate: -2, focus: '75% 42%', caption: 'Conducente: "In macchina si sta benissimo".' },
  q12: { file: 'sticker3.webp', kind: 'sticker', rotate: -4 },
  q13: { file: 'img15.jpg', kind: 'photo', rotate: 2, caption: 'Ambiente di lavoro in cui il soggetto esprime il massimo potenziale.' },
  q14: { file: 'img3.jpg', kind: 'photo', rotate: -2, caption: 'Soggetto in fase di recupero mnemonico (esito non confermato).' },
  q15: { file: 'img11.jpg', kind: 'photo', rotate: 2, focus: '0% 42%', caption: 'Autovalutazione spontanea, ripresa dal vivo.' },
}

export const MEDIA = {
  welcomeGroup: { file: 'img6.jpg', caption: 'Fonte delle segnalazioni: il gruppo sociale del candidato, in occasione di una riunione informale.' },
  callAvatar: 'img9.jpg',
  scan: { file: 'img13.jpg', caption: 'Soggetto in osservazione' },
  prognosisSticker: 'sticker5.webp',
  appealSticker: 'sticker2.webp',
  dossier: [
    { file: 'img1.jpg', caption: 'Reperto A · Scelta ponderata in ambiente non creditizio.' },
    { file: 'img8.jpg', caption: 'Reperto B · Travestimento per camuffare l\'idoneità (inefficace).' },
    { file: 'img12.jpg', focus: '40% 48%', caption: 'Reperto C · Rapporti con figure di riferimento non umane.' },
  ],
}
