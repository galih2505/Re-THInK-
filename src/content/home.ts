/**
 * The home page's words and lists, top to bottom (src/pages/index.astro and src/components/home/).
 * Edit freely: every string is plain text. `scene` names a drawn picture (src/lib/art/palettes.ts),
 * `icon` a line icon (src/lib/art/icons.mjs), `tone` the colour of an icon's tile.
 */
import {portraitFor} from '../lib/art/portraits';
import type {Portrait, Tone} from '../lib/types';
import faq from './data/faq.json';
import testimonials from './data/testimonials.json';
import {optionalText, text, validate, z} from '../lib/validate';

export const PARTNERS: {name: string; icon: string}[] = [
  {
    name: "Terravia",
    icon: "mountain"
  },
  {
    name: "BlueReef",
    icon: "wave"
  },
  {
    name: "Kaldera",
    icon: "nest"
  },
  {
    name: "SawahCo",
    icon: "grid3d"
  },
  {
    name: "Lumbung",
    icon: "stack"
  },
  {
    name: "Wanderly",
    icon: "compass"
  },
  {
    name: "Ecolodge",
    icon: "leaf"
  },
  {
    name: "Nusantrip",
    icon: "globe"
  }
];

export const PILLARS: {number: string; title: string; text: string; icon: string; tone?: Tone; scene: string}[] = [
  {
    number: "01",
    title: "Regenerative Tourism",
    text: "We help places restore nature and culture so visitors and residents both benefit.",
    icon: "coil",
    scene: "aboutCard"
  },
  {
    number: "02",
    title: "Hospitality",
    text: "We shape guest experiences that feel welcoming, local and kind to every place.",
    icon: "chain",
    tone: "lilac",
    scene: "svc2"
  },
  {
    number: "03",
    title: "Intelligent Tech",
    text: "We bring in data and digital tools that make good decisions easier to take.",
    icon: "badge",
    tone: "mint",
    scene: "svc3"
  },
  {
    number: "04",
    title: "Knowledge",
    text: "We train teams and share research so progress continues long after we leave.",
    icon: "rings",
    tone: "sand",
    scene: "svc1"
  }
];

/** The four results; also on the About page. */
export const STATS: {value: string; title: string; caption: string}[] = [
  {
    value: "94%",
    title: "Client satisfaction rate",
    caption: "Partnerships Built To Last"
  },
  {
    value: "2.8×",
    title: "Average local revenue share",
    caption: "More Visitor Spending Stays Local"
  },
  {
    value: "120+",
    title: "Destinations and properties",
    caption: "Smarter Tourism Operations At Scale"
  },
  {
    value: "$12M+",
    title: "Community value unlocked",
    caption: "Shared Value Through Better Tourism"
  }
];

/** Heights of the bar caps in the impact band, left to right (in its 210px-tall drawing). */
export const BAR_TOPS = [91,84,90,93,86,85,90,84,85,92,90,86,84,89,85,84,84,85,86,85,85,84,85,87,87,90,90,84,85,84,88,85,84,85,85,84,85,85,84,90,84,84,85,84,84,85,84,85,85,92,85,85,84,89,92,91,89,92,84,85,84,85,90,92,92,85,84,85];

export const CHALLENGES: {icon: string; tone?: Tone; title: string; text: string; risks: [string, string]}[] = [
  {
    icon: "grid3d",
    tone: "mint",
    title: "Overtourism Pressure",
    text: "Rapid visitor growth crowds popular sites, strains local infrastructure and slowly wears down the goodwill of the communities who host every guest.",
    risks: [
      "Damaged sites",
      "local resistance."
    ]
  },
  {
    icon: "spiral",
    tone: "lilac",
    title: "Unclear Direction",
    text: "Without a data-driven roadmap, destinations chase short-term arrivals instead of building lasting value for residents, businesses and nature.",
    risks: [
      "Wasted budgets",
      "stalled progress."
    ]
  },
  {
    icon: "knot",
    tone: "sand",
    title: "Fragmented Data",
    text: "Booking, visitor and environmental data sit in separate systems, so important decisions are made on guesses instead of one shared picture.",
    risks: [
      "Slow decisions",
      "missed opportunities."
    ]
  },
  {
    icon: "nest",
    tone: "ice",
    title: "Rising Climate Risk",
    text: "Extreme weather, scarce resources and changing traveller expectations expose operators to risks that need careful planning now, not later.",
    risks: [
      "Lost bookings",
      "stranded assets."
    ]
  }
];

export const FEATURED: {icon: string; tone?: Tone; title: string; text: string; scene: string}[] = [
  {
    icon: "lens",
    tone: "lilac",
    title: "Measure Your Tourism Footprint",
    text: "We map visitor flows, resource use and community impact to uncover where real improvement starts.",
    scene: "featured"
  },
  {
    icon: "venn3",
    tone: "mint",
    title: "Align Partners Around Shared Goals",
    text: "We bring government, businesses and communities onto one shared plan, so everyone knows what matters most this season.",
    scene: "featured2"
  },
  {
    icon: "ascend",
    tone: "sand",
    title: "Build Practical Action Plans",
    text: "We turn priorities into a step-by-step plan with clear owners, timelines and measures of success.",
    scene: "featured3"
  }
];

export const WHY: {icon: string; tone?: Tone; title: string; text: string; points: string[]}[] = [
  {
    icon: "chain",
    tone: "lilac",
    title: "Insight",
    text: "We study visitor data, local needs and the natural setting to find where the real opportunity sits.",
    points: [
      "Deep Destination Understanding.",
      "Clear Community Insight.",
      "Data-Backed Opportunities."
    ]
  },
  {
    icon: "venn4",
    tone: "mint",
    title: "Strategy",
    text: "We create clear, practical direction that helps your destination grow with confidence.",
    points: [
      "Balanced Growth Targets.",
      "Shared Stakeholder Goals.",
      "Realistic Roadmaps."
    ]
  },
  {
    icon: "chevrons",
    tone: "sand",
    title: "Technology",
    text: "We put simple digital tools in place so your team sees what is happening, as it happens.",
    points: [
      "Live Visitor Dashboards.",
      "Smarter Booking Flows.",
      "Automated Reporting."
    ]
  },
  {
    icon: "globe",
    tone: "ice",
    title: "Impact",
    text: "We measure what changes for people, places and profit — and keep improving it together.",
    points: [
      "Community Benefit Tracking.",
      "Lower Footprint Per Guest.",
      "Results You Can Report."
    ]
  }
];

/** Edited in src/content/data/testimonials.json (or the CMS). */
export const TESTIMONIALS: {quote: string; name: string; role: string; stat: string; statLabel: string; portrait: Portrait}[] = validate(
  'testimonials.json',
  z.array(z.object({quote: text, name: text, role: optionalText, stat: optionalText, statLabel: optionalText})),
  testimonials
).map((t, i) => ({...t, portrait: portraitFor.testimonial(i)}));

/** Edited in src/content/data/faq.json (or the CMS). */
export const FAQS: {question: string; answer: string}[] = validate('faq.json', z.array(z.object({question: text, answer: text})), faq);
