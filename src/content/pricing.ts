/** The three plans (home and Pricing pages, the contact form's plan list) and what every plan includes. */
import type {Tone} from '../lib/types';
import {optionalText, slug, text, textList, validate, z} from '../lib/validate';
import plans from './data/plans.json';

/** Edited in src/content/data/plans.json (or the CMS). `slug` is what the contact form's plan list sends. */
export const PLANS: {
  slug: string;
  name: string;
  text: string;
  price: string;
  oldPrice: string;
  save: string;
  items: string[];
  duration: string;
  stat: string;
  statLabel: string;
  pill: string;
  scene: string;
}[] = validate(
  'plans.json',
  z.array(
    z.object({
      slug,
      name: text,
      text: optionalText,
      price: text,
      oldPrice: optionalText,
      save: optionalText,
      items: textList,
      duration: optionalText,
      stat: optionalText,
      statLabel: optionalText,
      pill: optionalText,
      scene: text,
    })
  ),
  plans
);

export const INCLUDED: {icon: string; tone?: Tone; title: string; text: string}[] = [
  {
    icon: "badge",
    tone: "mint",
    title: "Senior advisers only",
    text: "Every engagement is led by an experienced adviser — never handed to juniors."
  },
  {
    icon: "stack",
    tone: "lilac",
    title: "Your data stays yours",
    text: "We sign a data agreement on day one and hand everything back at the end."
  },
  {
    icon: "spiral",
    tone: "sand",
    title: "Month to month",
    text: "After the first 90 days you can pause or stop with 30 days of notice."
  },
  {
    icon: "bars",
    tone: "ice",
    title: "Fixed, clear prices",
    text: "One price per month, agreed in advance. No hourly surprises."
  }
];
