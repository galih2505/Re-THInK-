/** Blog authors, by the name a post gives in its `author` front matter. Edited in src/content/data/authors.json (or the CMS). */
import {portraitFor} from '../lib/art/portraits';
import type {Portrait} from '../lib/types';
import {optionalText, text, validate, z} from '../lib/validate';
import authors from './data/authors.json';

export const AUTHORS: Record<string, {role: string; photo?: string; portrait: Portrait}> = Object.fromEntries(
  validate('authors.json', z.array(z.object({name: text, role: optionalText, photo: optionalText})), authors).map((a, i) => [a.name, {role: a.role, photo: a.photo || undefined, portrait: portraitFor.author(i)}])
);
