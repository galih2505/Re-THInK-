import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';

/** The CMS (.pages.yml) writes an emptied field as '' or null: treat that as "not set". */
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess(v => (v === '' || v === null ? undefined : v), schema.optional());

/**
 * The blog: one Markdown file per post in `src/content/blog/`. The file name
 * is the URL (`hello-world.md` → `/blog/hello-world/`). Front matter is
 * checked at build time: a missing title or a bad date fails the build with
 * the file name, before anything goes live.
 */
const blog = defineCollection({
  loader: glob({pattern: '**/*.md', base: './src/content/blog'}),
  schema: ({image}) =>
    z.object({
      title: z.string().min(1).max(120),
      /** One or two sentences: the list, the meta description, social cards. */
      description: z.string().min(1).max(200),
      publishedAt: z.coerce.date(),
      updatedAt: optional(z.coerce.date()),
      author: optional(z.string().max(80)),
      /**
       * The cover (1200×630 or larger, 16:9-ish), one of:
       *   - a file in `src/assets/` relative to the post (`../../assets/blog/post.jpg`):
       *     optimised at build (AVIF/WebP, several widths). PREFERRED;
       *   - a path in `public/` (`/images/post.webp`), served as committed;
       *   - an https URL (an image CDN).
       */
      cover: optional(z
        .union([
          z.string().regex(/^(\/[^/]|https:\/\/)/, 'Use ./ or ../ for src/assets, a /path in public/ or an https:// URL.'),
          image(),
        ])),
      coverAlt: z.preprocess(v => v ?? '', z.string().max(200)),
      /** Lowercase words; each gets a page at `/blog/tags/<tag>/`. */
      tags: z.preprocess(v => v ?? [], z.array(z.string().min(1).max(40)).max(10)),
      /** The label on the post's card ("Strategy", "Technology"…). */
      category: z.string().min(1).max(40),
      /** The label's colour; none = the default green. */
      tone: optional(z.enum(['lilac', 'mint', 'sand', 'ice'])),
      /** The drawn picture for the card and the top of the post (src/lib/art/palettes.ts), until it has a `cover`. */
      scene: optional(z.string().min(1).max(40)),
      /** `true`: built in `npm run dev` only, never published. */
      draft: z.preprocess(v => v ?? false, z.boolean()),
    }),
});

export const collections = {blog};
