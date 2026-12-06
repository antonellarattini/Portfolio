# Portfolio · Antonella Rattini

Sito statico (HTML + CSS + JS, nessuna build) pronto per GitHub Pages.

## Come aggiornare

- **Testi e progetti**: modifica solo `content.js`. Ogni progetto è un blocco `{ ... }`; l'ordine nel file è l'ordine nel sito.
- **Copertine**: metti l'immagine in `img/covers/` e indica il percorso in `cover`. `focus` sposta l'inquadratura (es. `"50% 30%"`).
- **Testi tra le tavole**: blocchi `sections` di ogni progetto (`before` = tavola davanti a cui compaiono).
- **Tavole del progetto**: immagini in `img/pages/` (oggi sono le pagine del PDF, `p-01.jpg` … `p-51.jpg`), elencate in `pages`.
- **Contatti**: compila `email`, `instagram`, `linkedin` in cima a `content.js`.
- **Font e colori**: tutto in cima allo `<style>` di `index.html` (variabili `--serif`, `--sans`, `--bg`, `--ink`…).

## Font

Titoli: Newsreader Light con spaziatura -2%. Testi: Instrument Sans. Entrambi da Google Fonts; si cambiano dalle variabili `--serif` e `--sans`.

## PDF

`print.html` genera la versione PDF dagli stessi contenuti: aprila in Chrome e stampa in PDF (A4 orizzontale, margini nessuno).

## Pubblicare su GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → `main` / root. (Per un repo privato serve GitHub Pro; altrimenti rendi il repo pubblico.)
