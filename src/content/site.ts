/**
 * The site's own words that every page shares: name, menu, footer and contact details.
 * Edit freely. Every string is plain text (rendered escaped).
 */
import type {Link} from '../lib/types';
import {optionalText, text, validate, z} from '../lib/validate';
import contactData from './data/contact.json';

export const SITE = {
  name: 'Re-THInK',
  /** One sentence: the home page's meta description and the default for every page. */
  description:
    'Re-THInK is a tourism consulting company for Regenerative Tourism, Hospitality, Intelligent Technology and Knowledge.',
  /** The line under the menus. */
  tagline: 'Regenerative Tourism Consulting',
  /** `en`, `id`, … : the page language (screen readers, search engines). */
  lang: 'en',
  /**
   * The site's public address, for canonical URLs and social cards
   * (`https://www.example.com`, no trailing slash). Leave empty until known: a Publish sets it.
   */
  url: '',
};

/** One drop-down of the top menu. `twoColumns` lays a long list out in two columns. */
export interface NavGroup {
  name: string;
  twoColumns?: boolean;
  links: Link[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    name: 'Home',
    links: [
      {label: 'Overview', href: '/'},
      {label: 'Our Impact', href: '/#impact'},
      {label: 'Why Re-THInK', href: '/#why'},
      {label: 'Client Stories', href: '/#testimonials'},
    ],
  },
  {
    name: 'About',
    links: [
      {label: 'About Re-THInK', href: '/about/'},
      {label: 'What Our Name Means', href: '/about/#name'},
      {label: 'How We Work', href: '/about/#approach'},
      {label: 'Our Team', href: '/about/#team'},
    ],
  },
  {
    name: 'Service',
    links: [
      {label: 'All Services', href: '/services/'},
      {label: 'Regenerative Tourism', href: '/services/regenerative-tourism/'},
      {label: 'Hospitality', href: '/services/hospitality/'},
      {label: 'Intelligent Technology', href: '/services/intelligent-technology/'},
      {label: 'Knowledge & Training', href: '/services/knowledge-training/'},
    ],
  },
  {
    name: 'Pages',
    twoColumns: true,
    links: [
      {label: 'Case Studies', href: '/case-studies/'},
      {label: 'Pricing', href: '/pricing/'},
      {label: 'Blog', href: '/blog/'},
      {label: 'Contact', href: '/contact/'},
      {label: 'Challenges', href: '/#challenges'},
      {label: 'FAQ', href: '/#faq'},
      {label: 'Our Team', href: '/about/#team'},
      {label: 'Not Found', href: '/404.html'},
    ],
  },
];

/** The plain link after the drop-downs. */
export const NAV_LINK: Link = {label: 'Blog', href: '/blog/'};

/** The site's main pages, flat (for anything that needs a simple list). */
export const NAV: Link[] = [
  {label: 'Home', href: '/'},
  {label: 'About', href: '/about/'},
  {label: 'Services', href: '/services/'},
  {label: 'Case Studies', href: '/case-studies/'},
  {label: 'Pricing', href: '/pricing/'},
  {label: 'Blog', href: '/blog/'},
  {label: 'Contact', href: '/contact/'},
];

/**
 * Email, phone, hours and social profiles: edited in src/content/data/contact.json (or the CMS).
 * `email` is shown as a mailto: link; the contact form opens an email to it.
 * An empty `phone` shows "Add your phone number" until one is added.
 */
const {social, ...contact} = validate(
  'contact.json',
  z.object({
    email: z.string().email(),
    subject: optionalText,
    phone: optionalText,
    hours: optionalText,
    where: optionalText,
    location: optionalText,
    social: z.preprocess(v => v ?? [], z.array(z.object({label: text, href: z.string().url().startsWith('https://')}))),
  }),
  contactData
);
export const CONTACT = contact;

export const FOOTER = {
  brandText: 'Regenerative Tourism, Hospitality, Intelligent Technology and Knowledge.',
  about: 'Re-THInK advises tourism leaders on regenerative, tech-ready growth.',
  credit: 'Regenerative Tourism, Hospitality, Intelligent Technology & Knowledge',
  explore: [
    {label: 'Home', href: '/'},
    {label: 'About', href: '/about/'},
    {label: 'Services', href: '/services/'},
    {label: 'Case Studies', href: '/case-studies/'},
    {label: 'Pricing', href: '/pricing/'},
    {label: 'Blog', href: '/blog/'},
    {label: 'Contact', href: '/contact/'},
    {label: 'Our Team', href: '/about/#team'},
    {label: 'Impact', href: '/#impact'},
    {label: 'Challenges', href: '/#challenges'},
  ] as Link[],
  more: [
    {label: 'Why Re-THInK', href: '/#why'},
    {label: 'FAQ', href: '/#faq'},
    {label: 'Client Stories', href: '/#testimonials'},
    {label: 'Book A Call', href: '/contact/'},
    {label: 'Newsletter', href: '#footer'},
    {label: 'Back To Top', href: '#top'},
  ] as Link[],
  services: [
    {label: 'Regenerative Tourism', href: '/services/regenerative-tourism/'},
    {label: 'Hospitality', href: '/services/hospitality/'},
    {label: 'Intelligent Tech', href: '/services/intelligent-technology/'},
    {label: 'Knowledge', href: '/services/knowledge-training/'},
    {label: 'Destination Scan', href: '/pricing/'},
    {label: 'Growth Partnership', href: '/pricing/'},
    {label: 'Enterprise Advisory', href: '/pricing/'},
    {label: 'Case Studies', href: '/case-studies/'},
    {label: 'Training', href: '/services/knowledge-training/'},
    {label: 'Consultation', href: '/contact/'},
  ] as Link[],
  /** Edited with the contact details (src/content/data/contact.json). */
  social: social as Link[],
};
