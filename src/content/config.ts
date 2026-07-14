import { defineCollection, z } from 'astro:content';

/**
 * Collezione `discipline` — contenuto GATED.
 * `descrizione` e `servizi` sono {{TODO-CLIENTE}}: finché null/vuoti,
 * il template mostra placeholder marcati, MAI testo inventato.
 */
const discipline = defineCollection({
  type: 'content',
  schema: z.object({
    index: z.string(), // "01"–"04"
    titolo: z.string(),
    // NB: `slug` è riservato da Astro (override URL) → usare entry.slug, non in schema
    responsabile: z.string(),
    ruolo: z.string(),
    email: z.string().email(),
    ordine: z.number(),
    // ── Contenuto gated ──
    descrizione: z.string().nullable().default(null),
    servizi: z.array(z.string()).default([]),
  }),
});

/**
 * Collezione `progetti` — FASE 2, gated.
 * Nessun progetto reale esiste: la collezione resta vuota.
 * Schema pronto per popolamento futuro senza rifattorizzare.
 */
const progetti = defineCollection({
  type: 'content',
  schema: z.object({
    titolo: z.string(),
    luogo: z.string(),
    anno: z.number(),
    disciplina: z.enum(['ingegneria', 'architettura', 'geologia', 'topografia']),
    descrizione: z.string(),
    copertina: z.string().optional(),
    pubblicato: z.boolean().default(false),
  }),
});

export const collections = { discipline, progetti };
