# CLAUDE.md — Studio Montaldo Canale Tempesta

Rebuild del sito di uno **studio tecnico multidisciplinare** (ingegneria, architettura, geologia, topografia) — Genova, dal 1956. Sostituisce un placeholder statico WebSite X5 "in costruzione". Sito vetrina B2B/B2C, statico, ad alta cura estetica.

Seed: `BRIEF_studio-montaldo-canale-tempesta.md` (BD Media — Sistema Pappagallo).

---

## Stack

- **Astro 5** (zero-JS di default, static output)
- **Tailwind CSS 4** — config CSS-first via `@theme` in `src/styles/global.css`
- **TypeScript** strict
- **GSAP + Lenis** — reveal minimali + smooth-scroll, reduced-motion safe
- **Formspree** — form contatti senza backend
- **Astro Content Collections** — `discipline/` (gated) + `progetti/` (fase 2)
- **@astrojs/sitemap** — sitemap automatica
- **Hosting:** Netlify (`netlify.toml`: redirect 301 + headers)

**Backend:** nessuno. Lead → form Formspree + telefono/email.

---

## Comandi

```bash
npm install
npm run dev       # dev server → http://localhost:3050
npm run build     # build produzione → dist/
npm run preview   # preview build
```

---

## ⚠️ REGOLE NON NEGOZIABILI (dal brief §0)

1. **Zero fabbricazione.** Non inventare testi, servizi, progetti, bio, numeri. Ogni sezione senza contenuto reale usa `<TodoBlock>` — placeholder **visibilmente marcato** `{{TODO-CLIENTE}}`, mai lorem ipsum credibile.
2. **Provenienza dati:** `ESTRATTO` (sito reale) · `PROPOSTA` (scelta di design) · `TODO-CLIENTE` (manca).
3. **Single-accent:** unico accento vivido = `#327097`. Il secondo blu `#7AAFDF` è **escluso** dal core.
4. **Identità:** "Poster Modernist" — base cream `#E3E2DE`, blocchi neri `#141414`, zero border-radius, griglia svizzera 12-col, label sidebar.

---

## Design system — Poster Modernist

Token in `src/styles/global.css` (`@theme`):

| Token | Valore | Uso |
|---|---|---|
| `--color-bg` | `#E3E2DE` | cream, background |
| `--color-block` | `#141414` | blocchi neri: CTA, heritage, footer |
| `--color-ink` | `#141414` | testo primario |
| `--color-text` | `#444343` | body |
| `--color-muted` | `#7A7A7A` | label, index, mono |
| `--color-border` | `#C7C7C7` | divisori 1px |
| `--color-accent` | `#327097` | UNICO accento |
| `--color-accent-hover` | `#245470` | hover + testo piccolo su cream (a11y) |

- **Font:** General Sans (display/body) + JetBrains Mono (index/dati) — **self-hostati** in `public/fonts/`, non Google Fonts. General Sans non ha il peso 900 free → mappato su Bold.
- **Zero radius** forzato globalmente (`* { border-radius: 0 }`).
- **Motion:** transizioni lineari 0.3s solo colore; reveal fade/translate corti; niente easing organico/bounce. `prefers-reduced-motion` rispettato.
- **Griglia:** 12-col (`.grid-12`), pattern label sidebar (cols 1-3 sticky, cols 4-12 contenuto), bordi 1px tra sezioni.

---

## Struttura

- `src/data/studio.ts` — **single source of truth** dati studio (solo `ESTRATTO`).
- `src/components/` — componenti poster (Header, Footer, Hero, DisciplineCard/Grid, HeritageBlock, TeamGrid, PersonCard, ContactSection/Form, MapEmbed, SidebarLabel, PosterButton, PageHero, Reveal, **TodoBlock**).
- `src/content/discipline/*.md` — 4 discipline, `descrizione: null` + `servizi: []` finché il cliente non fornisce testi.
- `src/pages/` — index, studio, servizi, discipline/[slug], progetti, contatti, cookie-policy, disclaimer, 404.

---

## Dati reali (ESTRATTO)

- **Sede:** Via Corsica 2/1 (Piano Terra), 16128 Genova (GE)
- **Tel:** +39 010 570 5585 · **Email:** info@studiomontaldocanale.com
- **Fondazione:** 1956 — Ing. Elio Montaldo (1931–2016)
- **Dipartimenti:** Ingegneria (Ing. Daniele Canale), Architettura (Arch. Giorgio Montaldo), Geologia (Geol. Stefano Montaldo), Topografia (Geom. Danilo Tempesta) — email + P.IVA in `studio.ts`.

---

## TODO prima del go-live (Appendice C brief)

- [ ] `FORMSPREE_ID` reale in `src/data/studio.ts` (ora `YOUR_FORM_ID` placeholder).
- [ ] Descrizioni servizi per disciplina → `content/discipline/*.md`.
- [ ] Bio + foto team → `PersonCard`.
- [x] **Immagini reali estratte dal sito** (crawl HTML+CSS): 7 opere B/N in `src/assets/works/` (sip, galata, lambruschini, cattedrale, la-spezia, manni, costa) + ritratto fondatore in `src/assets/people/elio-montaldo.jpg`. Usate in: `WorksGallery` (home, /studio, /progetti), hover-preview discipline (`DisciplinePreview` — SIP/Cattedrale/La Spezia/Lambruschini), foto fondatore /studio. **Label dai filename studio** (zero-fabrication): titolo esatto, luogo, anno, disciplina, descrizione di ogni opera = ancora `{{TODO-CLIENTE}}`.
- [ ] Storia estesa studio + **bio fondatore** (testo) → `HeritageBlock` / `/studio` (foto già integrata).
- [ ] Portfolio progetti (fase 2) → schede dettagliate in `content/progetti/` (le foto realizzazioni sono già mostrate via `WorksGallery`).
- [x] Logo reale integrato: recuperato `favImage.png` (500px) dal sito → header (marchio blu su cream), footer (silhouette cream tinta via sharp per il nero), favicon 32/192/apple-touch. Source in `src/assets/logo/`. **Resta da avere il vettoriale SVG/AI/EPS** (attuale è raster) per scaling perfetto.
- [ ] **P.IVA Arch. Montaldo** da verificare: `03631100108` vs `01375020995` (App. B).
- [ ] OG raster 1200×630 (ora `public/og-default.svg` — WhatsApp/FB non renderizzano SVG).
- [ ] Revisione legale cookie-policy + disclaimer.
- [ ] (Consegna) segnalare dominio `.it` hijacked (spam) — recupero o dismissione.

---

## Note

- **Mai `<a href>` per link interni** cross-page: in Astro static i link nativi vanno bene (no client router), ma mantenere path assoluti (`/studio`, `/contatti`).
- **Redirect 301** dai vecchi `.html` in `netlify.toml` — non rimuovere.
- Mappa via **OpenStreetMap** embed (no cookie Google, GDPR).
