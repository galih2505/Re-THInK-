/**
 * The home page's words and lists, top to bottom (src/pages/index.astro and src/components/home/).
 * Edit freely: every string is plain text. `scene` names a drawn picture (src/lib/art/palettes.ts),
 * `icon` a line icon (src/lib/art/icons.mjs), `tone` the colour of an icon's tile.
 */
import type {Portrait, Tone} from '../lib/types';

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

export const TESTIMONIALS: {quote: string; name: string; role: string; stat: string; statLabel: string; portrait: Portrait}[] = [
  {
    quote: "\"Re-THInK gave our tourism office the structure we were missing. Visitor data, a 90-day plan and honest feedback turned a crowded year into our most balanced season.\"",
    name: "Ayu Pertiwi",
    role: "Head of Tourism – Lembah Hijau Regency",
    stat: "42% ↑",
    statLabel: "Local spending retained",
    portrait: {
      bg: "#46413c",
      skin: "#8f6349",
      hair: "#2b1d15",
      top: "#b8a387",
      long: true,
      seed: 0
    }
  },
  {
    quote: "\"Their training changed how our team works. We waste less, guests notice the difference, and our staff now own the sustainability plan instead of waiting for me.\"",
    name: "Daniel Hart",
    role: "General Manager – Coral Bay Lodge",
    stat: "35% ↓",
    statLabel: "Energy use per guest night",
    portrait: {
      bg: "#44403b",
      skin: "#8a6248",
      hair: "#3a2a1e",
      top: "#2c3029",
      seed: 0
    }
  },
  {
    quote: "\"The dashboard they built finally gave us one view of visitor flows. We now spread arrivals across the year instead of fighting every peak season.\"",
    name: "Maria Santos",
    role: "Director – Serra Alta Parks",
    stat: "28% ↑",
    statLabel: "Off-season arrivals",
    portrait: {
      bg: "#47443f",
      skin: "#b98566",
      hair: "#1f1712",
      top: "#8a6f5a",
      long: true,
      seed: 0
    }
  }
];

export const FAQS: {question: string; answer: string}[] = [
  {
    question: "How fast can we get started?",
    answer: "Most partners start within two weeks of the first call. The first week goes to learning about your destination before any work begins."
  },
  {
    question: "Do you work with our team or replace them?",
    answer: "We work alongside your team. We bring the plan, the tools and the structure; your people keep ownership of the work."
  },
  {
    question: "What kinds of organisations do you work with?",
    answer: "Tourism offices, hotels and resorts, tour operators, parks and heritage sites — from teams of 10 to regional authorities."
  },
  {
    question: "What if the plan needs to change halfway?",
    answer: "Plans change. We review progress every month and adjust priorities together, without restarting the project."
  },
  {
    question: "Do you offer month-to-month contracts?",
    answer: "Yes. After the first 90-day phase, every engagement runs month to month with 30 days of notice."
  }
];
