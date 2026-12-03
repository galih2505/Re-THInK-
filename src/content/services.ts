/**
 * The four services: their card on the home and Services pages and their own page
 * (`/services/<slug>/`, src/pages/services/[slug].astro). Change a slug only before the site is live.
 */
import type {Tone} from '../lib/types';

export const SERVICES: {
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
}[] = [
  {
    slug: "regenerative-tourism",
    tab: "Regenerative tourism",
    name: "Regenerative Tourism Strategy",
    summary: "A clear plan for welcoming more visitors without losing what makes your place special.",
    tags: "STRATEGY · BALANCE · POLICY · DIRECTION",
    icon: "flower",
    tone: "lilac",
    scene: "svc1",
    eyebrow: "REGENERATIVE TOURISM",
    lead: "Grow Visitor Numbers Without",
    accent: "Losing What Makes You Special",
    intro: "A clear, shared plan for welcoming visitors in a way that restores nature, respects culture and keeps more value in local hands.",
    outcomes: [
      "Balanced visitor flows across the year",
      "A plan your stakeholders actually share",
      "Fewer pressure points at popular sites",
      "Measurable benefit for residents"
    ],
    stats: [
      {
        label: "Typical first phase",
        value: "90 days"
      },
      {
        label: "Stakeholder workshops",
        value: "3–5"
      },
      {
        label: "Impact review cycle",
        value: "Monthly"
      }
    ],
    who: "Tourism offices, regional authorities, protected areas and heritage sites that feel growth pulling in different directions.",
    steps: [
      {
        title: "Listen to the place",
        text: "We meet residents, businesses, guides and officials, and walk the sites ourselves. The goal is to understand what people want to protect before we talk about growth."
      },
      {
        title: "Measure the footprint",
        text: "We bring together visitor counts, spending, resource use and community feedback into one baseline, so every later decision can be checked against it."
      },
      {
        title: "Agree on direction",
        text: "In short, focused workshops we turn the findings into a handful of priorities, with a clear owner and timeline for each."
      },
      {
        title: "Put it to work",
        text: "We help your team run the first 90 days: new visitor routes, local supplier programmes, simple rules for busy sites, and a monthly review rhythm."
      }
    ],
    deliverables: [
      "Destination impact baseline",
      "Regenerative tourism strategy (short and practical)",
      "Visitor management plan for busy sites",
      "Local benefit and supplier programme",
      "Monthly progress dashboard"
    ]
  },
  {
    slug: "hospitality",
    tab: "Hospitality excellence",
    name: "Hospitality Excellence",
    summary: "Guest experiences and operations that delight visitors and respect local people — not just ratings.",
    tags: "SERVICE · GUESTS · OPERATIONS · CARE",
    icon: "bars",
    tone: "mint",
    scene: "svc2",
    eyebrow: "HOSPITALITY",
    lead: "Guest Experiences That Feel",
    accent: "Local, Warm And Kind",
    intro: "We help hotels, lodges and tour operators design service and operations that guests remember and communities are proud of.",
    outcomes: [
      "Higher guest satisfaction and repeat stays",
      "Lower energy, water and waste per guest",
      "Staff who own the standards",
      "Stories guests want to share"
    ],
    stats: [
      {
        label: "Typical programme",
        value: "12 weeks"
      },
      {
        label: "Properties per cohort",
        value: "1–20"
      },
      {
        label: "Service audits",
        value: "Quarterly"
      }
    ],
    who: "Independent hotels, eco-lodges, resort groups and tour operators who want their sustainability work to show up in the guest experience.",
    steps: [
      {
        title: "See it as a guest",
        text: "We stay, book and travel like your guests do, and map every moment from first search to the review they leave."
      },
      {
        title: "Find the quiet waste",
        text: "We look at energy, water, food and laundry with your team, and find the savings that do not cost comfort."
      },
      {
        title: "Design the standard",
        text: "Together we write simple service standards that include local food, local guides and honest sustainability messages."
      },
      {
        title: "Train and follow up",
        text: "We train the team on the floor, not in a classroom, and check back every month until the habits stick."
      }
    ],
    deliverables: [
      "Guest journey map",
      "Resource-use review with savings plan",
      "Service and sustainability standards",
      "On-the-job team training",
      "Guest feedback and review tracking"
    ]
  },
  {
    slug: "intelligent-technology",
    tab: "Intelligent technology",
    name: "Intelligent Technology",
    summary: "Visitor data and simple digital tools, so everyone reads the same numbers on the ground.",
    tags: "DATA · DIGITAL · INSIGHT · AUTOMATION",
    icon: "globe",
    tone: "sand",
    scene: "svc3",
    eyebrow: "INTELLIGENT TECHNOLOGY",
    lead: "Simple Digital Tools So Everyone",
    accent: "Reads The Same Numbers",
    intro: "We connect booking, visitor and environmental data into clear dashboards and practical tools your team will use every day.",
    outcomes: [
      "One shared view of visitors and impact",
      "Reports in minutes instead of weeks",
      "Early warning for crowding",
      "Smarter, fairer pricing and booking"
    ],
    stats: [
      {
        label: "Data sources joined",
        value: "Up to 12"
      },
      {
        label: "Dashboard live in",
        value: "6 weeks"
      },
      {
        label: "Reporting time saved",
        value: "70%"
      }
    ],
    who: "Destinations, parks and hospitality groups whose data sits in many places and is rarely used to make decisions.",
    steps: [
      {
        title: "Map your data",
        text: "We list every source you already have — bookings, ticketing, counters, surveys, utilities — and how good each one is."
      },
      {
        title: "Choose the few numbers",
        text: "With your team we pick the handful of measures that matter most, so dashboards stay short and useful."
      },
      {
        title: "Build and connect",
        text: "We set up the tools, often with software you already pay for, and connect the data so it refreshes on its own."
      },
      {
        title: "Make it a habit",
        text: "We run the first review meetings with your team and adjust the tools until they fit the way you work."
      }
    ],
    deliverables: [
      "Data map and quality review",
      "Visitor and impact dashboard",
      "Crowding and capacity alerts",
      "Booking and pricing recommendations",
      "Hand-over guide and training"
    ]
  },
  {
    slug: "knowledge-training",
    tab: "Knowledge & training",
    name: "Knowledge & Training",
    summary: "Workshops, research and playbooks that keep your team improving — long after we leave.",
    tags: "LEARNING · RESEARCH · SKILLS · CAPACITY",
    icon: "stack",
    tone: "ice",
    scene: "svc4",
    eyebrow: "KNOWLEDGE & TRAINING",
    lead: "Teams That Keep Improving",
    accent: "Long After We Leave",
    intro: "Workshops, research and playbooks that build lasting skills in regenerative tourism, hospitality and digital practice.",
    outcomes: [
      "Confident teams with shared language",
      "Playbooks for the work you repeat",
      "Research you can cite and share",
      "Less dependence on outside advisers"
    ],
    stats: [
      {
        label: "Workshop formats",
        value: "1 day – 3 months"
      },
      {
        label: "Participants per cohort",
        value: "Up to 40"
      },
      {
        label: "Follow-up coaching",
        value: "Included"
      }
    ],
    who: "Tourism boards, hotel schools, associations and companies that want their own people to lead the change.",
    steps: [
      {
        title: "Find the skills gap",
        text: "We talk with team members at every level and agree on the skills that would make the biggest difference."
      },
      {
        title: "Design the learning",
        text: "Short, practical sessions built around your real cases — no generic slides."
      },
      {
        title: "Learn by doing",
        text: "Participants apply each idea to a live project between sessions, with coaching from our advisers."
      },
      {
        title: "Write it down",
        text: "We turn what works into simple playbooks and checklists your team can keep using and updating."
      }
    ],
    deliverables: [
      "Skills review and learning plan",
      "Workshops and labs on your own cases",
      "Coaching between sessions",
      "Team playbooks and checklists",
      "Research briefs and reports"
    ]
  }
];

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
