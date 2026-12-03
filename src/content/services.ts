/**
 * The services: their card on the home and Services pages and their own page
 * (`/services/<slug>/`, src/pages/services/[slug].astro). The list itself is
 * src/content/data/services.json, editable in the CMS. A changed slug changes the page's address.
 */
import type {Tone} from '../lib/types';
import {pairList, slug, text, textList, tone, validate, z} from '../lib/validate';
import services from './data/services.json';

export interface Service {
  slug: string;
  /** The short name in the home page's tab list. */
  tab: string;
  name: string;
  summary: string;
  tags: string;
  icon: string;
  tone?: Tone;
  scene: string;
  eyebrow: string;
  lead: string;
  accent: string;
  intro: string;
  outcomes: string[];
  stats: {label: string; value: string}[];
  who: string;
  steps: {title: string; text: string}[];
  deliverables: string[];
}

/** Edited in src/content/data/services.json (or the CMS: .pages.yml). */
export const SERVICES: Service[] = validate(
  'services.json',
  z.array(
    z.object({
      slug,
      tab: text,
      name: text,
      summary: text,
      tags: z.string(),
      icon: text,
      tone,
      scene: text,
      eyebrow: z.string(),
      lead: text,
      accent: text,
      intro: text,
      outcomes: textList,
      stats: pairList('label', 'value'),
      who: z.string(),
      steps: pairList('title', 'text'),
      deliverables: textList,
    })
  ),
  services
);

/** "How we work" on the Services page. */
export const PROCESS: {number: string; title: string; text: string}[] = [
  {
    number: "01",
    title: "Free first call",
    text: "A 20-minute conversation about your place, your goals and what is getting in the way."
  },
  {
    number: "02",
    title: "Short proposal",
    text: "Within a week you get a one-page plan with scope, timeline and a fixed price."
  },
  {
    number: "03",
    title: "Work together",
    text: "We work alongside your team with a weekly rhythm and a monthly progress review."
  },
  {
    number: "04",
    title: "Hand over",
    text: "Tools, playbooks and skills stay with your team when the engagement ends."
  }
];
