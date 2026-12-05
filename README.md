# ZiMO

Norsk nettside for ZiMO AS. Astro produserer statisk HTML til GitHub Pages. Three.js-illustrasjonen lastes ved behov. En statisk SVG vises uten WebGL eller med redusert bevegelse.

## Utvikling

Kjør `npm ci`, `npm run dev` og deretter `npm run format:check && npm run check && npm run build`. Produksjonsbygget ligger i `dist/`.

Push til `main` starter eksisterende GitHub Pages-workflow. Domenet er definert i `public/CNAME` og skal ikke endres for en innholdsoppdatering.
