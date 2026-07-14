# Studio Montaldo Canale Tempesta

Sito vetrina dello **Studio Montaldo Canale Tempesta** — studio tecnico multidisciplinare (ingegneria, architettura, geologia, topografia), Genova dal 1956.

Costruito con **Astro 5** + **Tailwind CSS 4** (sito statico, zero-JS di default). Design system "Poster Modernist".

## Sviluppo locale

```bash
npm install
npm run dev       # http://localhost:3050
npm run build     # build di produzione → dist/
npm run preview   # anteprima del build
```

Richiede **Node 20** (vedi `.nvmrc`).

## Deploy su Netlify

Il sito è **statico** (nessun adapter/SSR): Netlify esegue `npm run build` e pubblica `dist/`. Configurazione in [`netlify.toml`](./netlify.toml) — build, redirect 301 dai vecchi URL `.html`, security headers, caching asset.

### Opzione A — Deploy da Git (consigliato)

1. Crea un repository (GitHub/GitLab) e fai push del progetto.
2. Su Netlify: **Add new site → Import an existing project** → seleziona il repo.
3. Netlify legge `netlify.toml` (build `npm run build`, publish `dist`): lascia i default e conferma.
4. Ogni push sul branch di produzione → deploy automatico.

### Opzione B — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Opzione C — Drag & drop

Trascina la cartella `dist/` (dopo `npm run build`) su [app.netlify.com/drop](https://app.netlify.com/drop).

## Dominio

Dominio di produzione previsto: **studiomontaldocanale.com** (impostato in `astro.config.mjs` → `site`, usato per canonical + sitemap). Dopo il primo deploy, collegare il dominio in **Netlify → Domain management** e attivare HTTPS (Let's Encrypt automatico).

## Da completare prima del go-live

Vedi la checklist in [`CLAUDE.md`](./CLAUDE.md) (FORMSPREE_ID reale, testi discipline/servizi, bio team, P.IVA Arch. Montaldo, revisione legale, ecc.).
