# eliacinti.dev

Sito personale e hub dei progetti di Elia Cinti.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (Light & Dark mode nativi + toggle manuale)
- Motion (`motion/react`) con supporto completo a `prefers-reduced-motion`
- Font self-hosted: Geist + Geist Mono (`@fontsource-variable/*`)
- Icone: Phosphor Icons (`@phosphor-icons/react`)
- Bilingue IT / EN (`src/data/copy.ts` e `src/data/projects.ts`)

## Comandi

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Aggiungere un nuovo progetto

Apri `src/data/projects.ts` e aggiungi un oggetto all'array `PROJECTS`:

- `status`: `'live'` | `'in-progress'` | `'upcoming'`
- `format`: `'product'` (sito attivo) | `'story'` (racconto tecnico) | `'stealth'` (riservato)
- `featured`: `true` per mostrarlo anche nella sezione in evidenza in alto (richiede `href` e `image`)
- `href` / `domainLabel`: URL del sito del progetto (es. `https://cadence.eliacinti.dev`)

## Deploy su Cloudflare Pages (gratuito)

- Build command: `npm run build`
- Build output directory: `dist`
- Dominio custom: `eliacinti.dev` direttamente dal pannello DNS Cloudflare
