/**
 * The case studies: the home page slider, the list (`/case-studies/`) and one page each
 * (`/case-studies/<slug>/`, src/pages/case-studies/[slug].astro). The list itself is
 * src/content/data/cases.json, editable in the CMS. A changed slug changes the page's address.
 */
import {portraitFor} from '../lib/art/portraits';
import type {Portrait} from '../lib/types';
import {optionalText, pairList, slug, text, textList, validate, z} from '../lib/validate';
import cases from './data/cases.json';

export interface CaseStudy {
  slug: string;
  category: string;
  title: string;
  /** One line on the cards. */
  excerpt: string;
  client: {name: string; role: string; photo?: string; portrait: Portrait};
  results: {label: string; value: string}[];
  scene: string;
  summary: string;
  quote: string;
  challenge: string;
  actions: string[];
  result: string;
}

const data = validate(
  'cases.json',
  z.array(
    z.object({
      slug,
      category: text,
      title: text,
      excerpt: text,
      client: z.object({name: text, role: optionalText}),
      results: pairList('label', 'value'),
      scene: text,
      summary: optionalText,
      quote: optionalText,
      challenge: optionalText,
      actions: textList,
      result: optionalText,
    })
  ),
  cases
);

export const CASES: CaseStudy[] = data.map((c, i) => ({...c, client: {...c.client, portrait: portraitFor.case(i)}}));
