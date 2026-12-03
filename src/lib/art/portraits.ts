/**
 * The drawn portrait placeholders, in list order (the people themselves are edited in
 * src/content/data/*.json). A real photo, once added there, takes the place of the drawing.
 */
import type {Portrait} from '../types';

const CASES: Portrait[] = [
  {
    bg: "#d9d4cc",
    skin: "#a8765a",
    hair: "#1d1410",
    top: "#e9e3da",
    long: true
  },
  {
    bg: "#cfd6cf",
    skin: "#d6a98a",
    hair: "#5a3e2a",
    top: "#5c6b55"
  },
  {
    bg: "#d8d0c6",
    skin: "#e0b597",
    hair: "#20160f",
    top: "#7d8f9a",
    long: true
  }
];
const TEAM: Portrait[] = [
  {
    bg: "#cfc8bc",
    skin: "#c99a7a",
    hair: "#2b1d15",
    top: "#224032",
    long: true
  },
  {
    bg: "#c9cfc8",
    skin: "#d4a685",
    hair: "#3a2a1e",
    top: "#8a6f5a"
  },
  {
    bg: "#d3cbc0",
    skin: "#b98566",
    hair: "#1f1712",
    top: "#3f5244"
  },
  {
    bg: "#c8ccc4",
    skin: "#e0b597",
    hair: "#5a3e2a",
    top: "#b8a387",
    long: true
  }
];
const TESTIMONIALS: Portrait[] = [
  {
    bg: "#46413c",
    skin: "#8f6349",
    hair: "#2b1d15",
    top: "#b8a387",
    long: true,
    seed: 0
  },
  {
    bg: "#44403b",
    skin: "#8a6248",
    hair: "#3a2a1e",
    top: "#2c3029",
    seed: 0
  },
  {
    bg: "#47443f",
    skin: "#b98566",
    hair: "#1f1712",
    top: "#8a6f5a",
    long: true,
    seed: 0
  }
];
const AUTHORS: Portrait[] = [
  {
    bg: "#cfc8bc",
    skin: "#c99a7a",
    hair: "#2b1d15",
    top: "#224032",
    long: true
  },
  {
    bg: "#c9cfc8",
    skin: "#b98566",
    hair: "#1f1712",
    top: "#3f5244"
  }
];

/** The n-th drawing of a list, repeating when the list grows longer than the drawings. */
const nth = (list: Portrait[], i: number) => list[i % list.length];
export const portraitFor = {
  case: (i: number) => nth(CASES, i),
  team: (i: number) => nth(TEAM, i),
  testimonial: (i: number) => nth(TESTIMONIALS, i),
  author: (i: number) => nth(AUTHORS, i),
};
