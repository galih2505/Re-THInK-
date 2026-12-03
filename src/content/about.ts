/** The About page's lists (src/pages/about.astro). Team names are still to be filled in. */
import {portraitFor} from '../lib/art/portraits';
import type {Portrait, Tone} from '../lib/types';
import {optionalText, text, validate, z} from '../lib/validate';
import team from './data/team.json';

export const LETTERS: {letter: string; title: string; text: string; tone?: Tone}[] = [
  {
    letter: "R·T",
    title: "Regenerative Tourism",
    text: "Tourism that leaves nature, culture and communities better than it found them, shares its benefits fairly and earns the welcome of the people who live there.",
    tone: "lilac"
  },
  {
    letter: "H",
    title: "Hospitality",
    text: "Warm, local and honest guest experiences — because how visitors are treated shapes how they treat a place.",
    tone: "mint"
  },
  {
    letter: "I",
    title: "Intelligent Technology",
    text: "Simple data and digital tools that help everyone see what is happening and decide what to do next.",
    tone: "sand"
  },
  {
    letter: "K",
    title: "Knowledge",
    text: "Research, training and playbooks that stay with your team long after an engagement ends.",
    tone: "ice"
  }
];

export const APPROACH: {number: string; title: string; text: string}[] = [
  {
    number: "01",
    title: "Listen First",
    text: "We start with the people and the place: residents, businesses, nature and the numbers you already have."
  },
  {
    number: "02",
    title: "Measure Honestly",
    text: "We build one shared baseline so every decision can be checked against real change."
  },
  {
    number: "03",
    title: "Plan Together",
    text: "A short, practical plan with clear owners — written with your team, not for it."
  },
  {
    number: "04",
    title: "Grow Responsibly",
    text: "Monthly reviews, new tools and training until the new habits run on their own."
  }
];

export const VALUES: {icon: string; title: string; text: string}[] = [
  {
    icon: "leaf",
    title: "Places before profit",
    text: "If a plan earns more but harms the place, it is not a good plan."
  },
  {
    icon: "compass",
    title: "Honest advice",
    text: "We say what we see, even when it is not what anyone hoped to hear."
  },
  {
    icon: "chip",
    title: "Technology that serves",
    text: "We only add tools that make people’s work easier and decisions better."
  },
  {
    icon: "book",
    title: "Leave knowledge behind",
    text: "Success is a team that no longer needs us."
  }
];

/** Edited in src/content/data/team.json (or the CMS). A `photo` replaces the drawn portrait. */
export const TEAM: {name: string; role: string; focus: string; photo?: string; portrait: Portrait}[] = validate(
  'team.json',
  z.array(z.object({name: text, role: optionalText, focus: optionalText, photo: optionalText})),
  team
).map((m, i) => ({
  ...m,
  photo: m.photo || undefined,
  portrait: portraitFor.team(i),
}));
