/** The three plans (home and Pricing pages, the contact form's plan list) and what every plan includes. */
import type {Tone} from '../lib/types';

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
}[] = [
  {
    slug: "destination-scan",
    name: "Destination Scan",
    text: "A focused review for hotels, operators and small destinations that need clear priorities before they invest more.",
    price: "$1,299",
    oldPrice: "$1,500",
    save: "SAVE 13%",
    items: [
      "Tourism Impact Review",
      "Stakeholder Strategy Workshop",
      "90-Day Regenerative Plan",
      "4 Coaching Sessions / Month",
      "Monthly Progress Review",
      "Email Support Between Calls"
    ],
    duration: "Completed in 6–8 weeks",
    stat: "4",
    statLabel: "Sessions / Month",
    pill: "ESSENTIAL FOUNDATION",
    scene: "pricing"
  },
  {
    slug: "growth-partnership",
    name: "Growth Partnership",
    text: "Ongoing guidance for growing destinations and hotel groups ready to put data and new practices to work.",
    price: "$2,499",
    oldPrice: "$2,900",
    save: "SAVE 14%",
    items: [
      "Everything In Destination Scan",
      "Visitor Data Dashboard Setup",
      "Quarterly Impact Report",
      "8 Coaching Sessions / Month",
      "Team Training Programme",
      "Priority Support"
    ],
    duration: "Runs for 6 months",
    stat: "8",
    statLabel: "Sessions / Month",
    pill: "MOST CHOSEN",
    scene: "pricing2"
  },
  {
    slug: "enterprise-advisory",
    name: "Enterprise Advisory",
    text: "A full partnership for regions, park authorities and large operators leading change across many sites.",
    price: "$4,800",
    oldPrice: "$5,500",
    save: "SAVE 13%",
    items: [
      "Everything In Growth Partnership",
      "Regional Tourism Strategy",
      "Smart Tourism Platform Plan",
      "12 Advisory Sessions / Month",
      "Leadership Knowledge Labs",
      "Dedicated Senior Advisor"
    ],
    duration: "Tailored 12-month programme",
    stat: "12",
    statLabel: "Sessions / Month",
    pill: "FULL PARTNERSHIP",
    scene: "pricing3"
  }
];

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
