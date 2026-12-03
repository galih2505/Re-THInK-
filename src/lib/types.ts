/** Shared shapes for the site's data files (src/content/*.ts). */

/** The colour of an icon tile or a tag: matches an `is-<tone>` class in src/styles/global.css. */
export type Tone = 'lilac' | 'mint' | 'sand' | 'ice';

/** A drawn portrait placeholder (src/lib/art/scenes.mjs `portrait()`): colours of the background, skin, hair and top. */
export interface Portrait {
  bg?: string;
  skin?: string;
  hair?: string;
  top?: string;
  long?: boolean;
  seed?: number;
  glows?: [number, number, number, string, number][];
}

/** A drawn landscape placeholder (src/lib/art/scenes.mjs `scene()`). */
export interface SceneSpec {
  kind: 'terraces' | 'coast' | 'village' | 'lake' | 'bamboo' | 'forest' | 'valley';
  sky?: string[];
  water?: string[];
  layers?: string[];
  sun?: string | false;
  sunX?: number;
  sunY?: number;
  accent?: string;
  cliff?: string;
  seed?: number;
  glows?: [number, number, number, string, number][];
  [key: string]: unknown;
}

export interface Link {
  label: string;
  href: string;
}
