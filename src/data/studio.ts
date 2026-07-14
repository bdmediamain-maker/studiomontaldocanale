/**
 * Dati studio — SINGLE SOURCE OF TRUTH.
 * Solo valori `ESTRATTO` (dal sito reale). I claim marketing e le bio
 * restano fuori: dove il brief marca {{TODO-CLIENTE}}, i componenti mostrano
 * un placeholder visibile, MAI testo inventato (regola §0 brief).
 */

export const STUDIO = {
  nome: 'Studio Montaldo Canale Tempesta',
  nomeBreve: 'Montaldo Canale Tempesta',
  mark: 'MCT',
  citta: 'Genova',
  fondazione: 1956,
  claim: 'Ingegneria · Architettura · Geologia · Topografia',
  descrizioneBreve:
    'Studio tecnico multidisciplinare a Genova dal 1956: ingegneria, architettura, geologia e topografia sotto lo stesso tetto.',
  fondatore: {
    nome: 'Ing. Elio Montaldo',
    anni: '1931–2016',
  },
  sede: {
    via: 'Via Corsica 2/1',
    dettaglio: 'Piano Terra',
    cap: '16128',
    citta: 'Genova',
    provincia: 'GE',
    paese: 'IT',
    // 44°24′07″N 8°56′18″E
    lat: 44.40194,
    lng: 8.93833,
  },
  telefono: {
    display: '+39 010 570 5585',
    href: '+390105705585',
  },
  emailGenerale: 'info@studiomontaldocanale.com',
  dominio: 'studiomontaldocanale.com',
} as const;

export type Disciplina = {
  index: string;
  slug: string;
  titolo: string;
  referente: string;
  ruolo: string;
  email: string;
  /** P.IVA — nota qualità dati in App. B brief per l'Arch. Montaldo */
  piva: string;
  pivaVerificare?: boolean;
};

export const DISCIPLINE: Disciplina[] = [
  {
    index: '01',
    slug: 'ingegneria',
    titolo: 'Ingegneria',
    referente: 'Ing. Daniele Canale',
    ruolo: 'Ingegnere',
    email: 'daniele.canale@gmail.com',
    piva: '01375020995',
  },
  {
    index: '02',
    slug: 'architettura',
    titolo: 'Architettura',
    referente: 'Arch. Giorgio Montaldo',
    ruolo: 'Architetto',
    email: 'archgmontaldo@gmail.com',
    // P.IVA da verificare: 03631100108 (contatti) vs 01375020995 (footer) — App. B
    piva: '03631100108',
    pivaVerificare: true,
  },
  {
    index: '03',
    slug: 'geologia',
    titolo: 'Geologia',
    referente: 'Geol. Stefano Montaldo',
    ruolo: 'Geologo',
    email: 'stefano.montaldo@yahoo.it',
    piva: '03657050104',
  },
  {
    index: '04',
    slug: 'topografia',
    titolo: 'Topografia',
    referente: 'Geom. Danilo Tempesta',
    ruolo: 'Geometra',
    email: 'danilo.tempesta75@gmail.com',
    piva: '03853110108',
  },
];

/**
 * Realizzazioni dello studio — foto REALI estratte dal sito originale (B/N).
 * `label` = riferimento dal filename dello studio (NON inventato). Titoli
 * completi, luogo, anno, disciplina e descrizioni restano {{TODO-CLIENTE}}:
 * qui si mostra solo la foto reale + il riferimento, senza fabbricare dati.
 */
export type Work = {
  slug: string;
  label: string;
  /** orientamento per il layout della griglia */
  orient: 'land' | 'port' | 'wide';
};

export const WORKS: Work[] = [
  { slug: 'la-spezia', label: 'La Spezia', orient: 'land' },
  { slug: 'sip', label: 'SIP', orient: 'port' },
  { slug: 'cattedrale', label: 'Cattedrale', orient: 'land' },
  { slug: 'lambruschini', label: 'Lambruschini', orient: 'land' },
  { slug: 'galata', label: 'Galata', orient: 'land' },
  { slug: 'manni', label: 'Manni', orient: 'land' },
  { slug: 'costa', label: 'Costa', orient: 'wide' },
];

/**
 * Mappa disciplina → opera per l'hover-preview in /servizi.
 * Le opere sono realizzazioni dello studio multidisciplinare (ogni edificio
 * ha coinvolto più discipline): l'abbinamento è per affinità visiva, la
 * didascalia mostra solo il riferimento reale.
 */
export const DISCIPLINE_PREVIEW: Record<string, string> = {
  ingegneria: 'sip',
  architettura: 'cattedrale',
  geologia: 'la-spezia',
  topografia: 'lambruschini',
};

/** Navigazione principale */
export const NAV = [
  { label: 'Studio', href: '/studio' },
  { label: 'Discipline', href: '/servizi' },
  { label: 'Progetti', href: '/progetti' },
  { label: 'Contatti', href: '/contatti' },
] as const;

/**
 * Endpoint Formspree — {{TODO-CLIENTE}}: sostituire con l'ID reale.
 * Placeholder: il form resta funzionante ma non consegna finché non impostato.
 */
export const FORMSPREE_ID = 'YOUR_FORM_ID';
