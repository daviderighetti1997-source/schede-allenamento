# Schede Allenamento

App web (PWA) per creare schede di allenamento, utilizzabile da PC e smartphone, anche offline.

Creato da Davide Righetti.

## Funzioni
- Anagrafica clienti (contatti, patologie, anamnesi) con ricerca e ordinamento
- Schede di allenamento per cliente, con database esercizi e immagini illustrative
- Schede modello gestibili dalle Impostazioni
- Esportazione in PDF, CSV e testo
- Grafico del carico per gruppo muscolare
- Annulla/ripristina, backup e importazione dati
- Dati salvati nel browser (IndexedDB)

## File
- `index.html` – l'applicazione completa
- `sw.js` – service worker (funzionamento offline e aggiornamenti)
- `manifest.json` – installazione come app
- `_headers` – regole di cache per Netlify
- `icon-*.png` – icone dell'app

## Pubblicazione
Carica la cartella su Netlify (drag and drop).
