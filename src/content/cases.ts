/**
 * The case studies: the home page slider, the list (`/case-studies/`) and one page each
 * (`/case-studies/<slug>/`, src/pages/case-studies/[slug].astro).
 */
import type {Portrait} from '../lib/types';

export const CASES: {
  slug: string;
  category: string;
  title: string;
  /** One line on the cards. */
  excerpt: string;
  client: {name: string; role: string; portrait: Portrait};
  results: {label: string; value: string}[];
  scene: string;
  summary: string;
  quote: string;
  challenge: string;
  actions: string[];
  result: string;
}[] = [
  {
    slug: "coastal-regency-year-round-visitors",
    category: "Destination",
    title: "How a coastal regency spread visitors across the whole year",
    excerpt: "A crowded peak and empty months — so we built a visitor dashboard and trained their team to run it.",
    client: {
      name: "Rina Wulandari",
      role: "Tourism Office Lead, Pesisir Biru",
      portrait: {
        bg: "#d9d4cc",
        skin: "#a8765a",
        hair: "#1d1410",
        top: "#e9e3da",
        long: true
      }
    },
    results: [
      {
        label: "OFF-SEASON VISITS",
        value: "2.1×"
      },
      {
        label: "LOCAL GUIDES TRAINED",
        value: "90"
      },
      {
        label: "PEAK CROWDING",
        value: "40% less"
      }
    ],
    scene: "case1",
    summary: "A coastal regency had a crowded six-week peak and quiet months the rest of the year. Together we spread visitors across the seasons and kept more spending in local villages.",
    quote: "\"The new routine made every decision easier. For the first time, the villages and the tourism office were looking at the same numbers.\"",
    challenge: "Most visitors arrived in the same six weeks, filled the same three beaches and left. Roads and reefs suffered, homestays in inland villages stayed empty, and residents were losing patience with tourism.",
    actions: [
      "Joined ticketing, homestay bookings and harbour counts into one weekly dashboard.",
      "Designed three village trails and a festival calendar for the quieter months.",
      "Trained 90 local guides and set up a simple booking page for their tours.",
      "Agreed on visitor limits for the two most fragile reef sites."
    ],
    result: "Within a year, off-season visits more than doubled and peak-day crowding at the main beaches fell by 40%. Village homestays now host guests all year, and the tourism office reviews the dashboard every Monday."
  },
  {
    slug: "eco-lodge-energy-third",
    category: "Hospitality",
    title: "Cutting energy costs by a third without cutting comfort",
    excerpt: "Smart meters and clearer routines brought costs down in one season.",
    client: {
      name: "Tom Becker",
      role: "Owner, Hillside Eco Lodge",
      portrait: {
        bg: "#cfd6cf",
        skin: "#d6a98a",
        hair: "#5a3e2a",
        top: "#5c6b55"
      }
    },
    results: [
      {
        label: "LOWER ENERGY USE",
        value: "34%"
      },
      {
        label: "GUEST RATING",
        value: "4.9"
      },
      {
        label: "MORE REPEAT GUESTS",
        value: "27%"
      }
    ],
    scene: "case2",
    summary: "A 38-room eco-lodge wanted to live up to its name without raising prices. We found the hidden waste and helped the team turn savings into a better stay.",
    quote: "\"Our staff now run the energy plan themselves. Guests notice the difference, and so do our bills.\"",
    challenge: "Energy and water bills had risen for three years in a row, and guest reviews mentioned the lodge’s green promise without seeing it in practice. The team wanted to change but did not know where to start.",
    actions: [
      "Installed simple meters and reviewed a month of data with the team.",
      "Changed laundry, cooling and kitchen routines with no loss of comfort.",
      "Added local food and guided walks that guests could book in advance.",
      "Wrote clear, honest sustainability notes for every room."
    ],
    result: "Energy use per guest night fell by 34% in one season. Guest ratings rose to 4.9 and repeat guests increased by 27%, with most new reviews mentioning the local food and walks."
  },
  {
    slug: "national-park-data-feeds",
    category: "Technology",
    title: "From 3 to 12 data feeds with the same small team",
    excerpt: "Three agencies now share one dashboard and act on it every week.",
    client: {
      name: "Lina Park",
      role: "Director, Green Ridge Parks",
      portrait: {
        bg: "#d8d0c6",
        skin: "#e0b597",
        hair: "#20160f",
        top: "#7d8f9a",
        long: true
      }
    },
    results: [
      {
        label: "DATA SOURCES JOINED",
        value: "12"
      },
      {
        label: "REPORTING TIME",
        value: "70% less"
      },
      {
        label: "PERMIT REVENUE",
        value: "+22%"
      }
    ],
    scene: "case3",
    summary: "Three agencies managed one national park with separate systems. We joined their data into one platform and a weekly routine that the same small team could run.",
    quote: "\"We stopped arguing about whose numbers were right and started deciding what to do about them.\"",
    challenge: "Permits, visitor counters and ranger reports sat in three different systems. Monthly reports took weeks to build, and decisions about trail closures and permit prices were made on guesswork.",
    actions: [
      "Mapped 12 data sources and fixed the gaps in the most important ones.",
      "Built a shared dashboard with crowding alerts for the busiest trails.",
      "Set up an online permit system with fair seasonal pricing.",
      "Trained staff from all three agencies to run the weekly review."
    ],
    result: "Reporting time fell by 70%, permit revenue grew by 22% and trail crowding alerts now reach rangers before the busiest hours. The same team runs it all without extra hires."
  }
];
