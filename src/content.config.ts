import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const score = z.number().int().min(0).max(5);

/**
 * One Markdown file per game. The body is the editor's take (licensed and
 * open-source games, 80–150 words, written after playing) or "About this
 * game" for our own originals, which carry no review (plan §6.3, §6.4).
 */
const games = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/games' }),
  schema: z
    .object({
      title: z.string().max(40),
      /** One-line hook shown on cards, under the title. */
      hook: z.string().min(10).max(90),
      /** Meta description, hand-written, 140–155 characters (plan §6.3). */
      description: z.string().min(120).max(160),
      genre: z.enum(['puzzle', 'arcade', 'strategy', 'idle']),
      origin: z.enum(['original', 'open-source', 'licensed-free', 'licensed-paid']),
      licence: z.object({
        /** e.g. "MIT", "Written licence from the developer", "Our own game" */
        name: z.string(),
        url: z.string().url().optional(),
        sourceUrl: z.string().url().optional(),
      }),
      developer: z.object({ name: z.string(), url: z.string().url().optional() }),
      released: z.coerce.date(),
      updated: z.coerce.date(),
      /** Date the game went live on the portal. */
      published: z.coerce.date(),
      engine: z.string(),
      /** Bytes before the first playable frame, compressed, as measured at intake. */
      downloadKB: z.number().int().positive(),
      /** Typical session, e.g. "2–5 min" */
      session: z.string(),
      sessionClass: z.enum(['short', 'medium', 'long']),
      players: z.string().default('1'),
      devices: z.enum(['all', 'desktop-only']),
      gamepad: z.boolean().default(false),
      saves: z.string(),
      controls: z.object({
        keyboard: z.string().optional(),
        mouse: z.string().optional(),
        touch: z.string().optional(),
      }),
      contentNotes: z.string(),
      accessibility: z.object({
        oneHanded: z.boolean(),
        withoutSound: z.boolean(),
        withoutColour: z.boolean(),
        withoutTimePressure: z.boolean(),
        notes: z.string().optional(),
      }),
      flashingWarning: z.boolean().default(false),
      /** Aspect ratio of the play area, width / height. */
      aspect: z.number().positive().default(16 / 10),
      orientation: z.enum(['any', 'landscape', 'portrait']).default('any'),
      /** Version folder of the current build on the game host (/v{n}/). */
      buildVersion: z.number().int().positive().default(1),
      similar: z.array(z.object({ slug: z.string(), reason: z.string().max(120) })).max(3).default([]),
      screenshots: z.array(z.object({ src: z.string(), alt: z.string().min(10) })).max(4).default([]),
      review: z
        .object({
          editor: z.string().optional(),
          date: z.coerce.date(),
          scores: z.object({
            fun: score,
            originality: score,
            polish: score,
            depth: score,
            phone: score,
            clarity: score,
          }),
        })
        .optional(),
      /** Extra iframe sandbox tokens approved by an editor for this game (plan §5.2). */
      sandboxExtra: z.array(z.enum(['allow-popups', 'allow-downloads', 'allow-modals', 'allow-forms'])).default([]),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      draft: z.boolean().default(false),
    })
    .superRefine((g, ctx) => {
      if (g.origin !== 'original' && !g.review) {
        ctx.addIssue({ code: 'custom', message: 'Licensed and open-source games need an editor review (plan §4.3).' });
      }
      if (g.origin === 'original' && g.review) {
        ctx.addIssue({ code: 'custom', message: 'No review on our own originals (plan §6.4).' });
      }
    }),
});

/** Genre hubs. The page is generated only once the genre has hubMinGames published games. */
const hubs = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/hubs' }),
  schema: z.object({
    genre: z.enum(['puzzle', 'arcade', 'strategy', 'idle']),
    h1: z.string(),
    description: z.string().min(120).max(160),
    /** Hand-picked order with a one-line reason per game; games not listed follow, with their hook. */
    games: z.array(z.object({ slug: z.string(), reason: z.string() })).default([]),
    updated: z.coerce.date(),
  }),
});

/** Editorial collections: a headline, a 150–300 word intro, games with one-line reasons. */
const editorialCollections = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/collections' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(120).max(160),
    year: z.number().int(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    games: z.array(z.object({ slug: z.string(), reason: z.string() })).min(1),
    draft: z.boolean().default(false),
  }),
});

/** Today's pick: a hand-ordered list set weekly (plan §7.5). */
const picks = defineCollection({
  loader: file('./src/data/picks.json'),
  schema: z.object({ id: z.string(), slug: z.string(), note: z.string().optional() }),
});

export const collections = { games, hubs, collections: editorialCollections, picks };
