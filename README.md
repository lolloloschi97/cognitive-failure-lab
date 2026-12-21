# IEIA — Test di idoneità alla vita autonoma

Web app satirica (Secret Santa) in React + TypeScript + Vite + Tailwind + Framer Motion + Lucide.
Nessun backend, nessun dato raccolto: tutto lo stato vive nel browser.

## Avvio
```bash
npm install
npm run dev        # sviluppo (accessibile anche da smartphone in LAN)
npm test           # verifica del punteggio: 5000 simulazioni, sempre < 60/100
npm run build      # produzione in dist/
```

## Personalizzazione
Tutto in **`src/config.ts`**: nome predefinito, domande, feedback, punti, penalità, testi del referto, data/ora dell'appuntamento.
Il nome si può anche passare via link: `https://…/?nome=Mario%20Rossi` (utile per il QR code).

## Deploy gratuito
- **GitHub Pages**: push su `main`, poi Settings → Pages → Source: *GitHub Actions* (workflow già pronto).
- **Vercel**: importa il repo, preset Vite, nessuna configurazione.

## QR code
```bash
npx qrcode -o qr.png "https://TUOUSER.github.io/cognitive-failure-lab/?nome=Mario%20Rossi"
```

## Certificato
Pulsante "Stampa o salva come PDF" (stampa A4 del browser).
