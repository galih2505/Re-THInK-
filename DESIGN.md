---
version: alpha
name: Re-THInK
description: Visual identity of the Re-THInK website (updated 2026-12-03, matches the built site) — Regenerative Tourism, Hospitality, Intelligent Technology and Knowledge. A calm, editorial consulting site in deep forest greens, warm cream and a fresh leaf accent.
colors:
  primary: "#98ffa1"
  secondary: "#224032"
  ink: "#111113"
  paragraph: "#555e6b"
  paragraph-light: "#aaafb5"
  placeholder-text: "#707071"
  white: "#ffffff"
  white-muted: "#d2d7d6"
  cream: "#f4f0ec"
  forest: "#1f322f"
  deep: "#112522"
  pine: "#223e3a"
  lilac: "#ead3fc"
  mint: "#a4f7d2"
  sand: "#eeeaea"
  ice: "#e5ebf6"
  stroke: "#dbdbdb"
  placeholder: "#d9d9d9"
  error: "#b3261e"
  bar-column: "#536360"
  bar-cap: "#98a49f"
  bar-base: "#6e8179"
  surface: "#ffffff"
  on-surface: "#111113"
typography:
  headline-display:
    fontFamily: Libre Caslon Text
    fontSize: 62px
    fontWeight: "400"
    lineHeight: "1.08"
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 52px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
  headline-sm:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
  title-lg:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: "400"
    lineHeight: "1.25"
    letterSpacing: -0.03em
  title-md:
    fontFamily: Libre Caslon Text
    fontSize: 20px
    fontWeight: "400"
    lineHeight: "1.36"
    letterSpacing: -0.03em
  body-lg:
    fontFamily: Inter Tight
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.4"
  body-md:
    fontFamily: Inter Tight
    fontSize: 16px
    fontWeight: "400"
    lineHeight: "1.46"
  body-sm:
    fontFamily: Inter Tight
    fontSize: 14px
    fontWeight: "400"
    lineHeight: "1.4"
  label-md:
    fontFamily: Inter Tight
    fontSize: 16px
    fontWeight: "500"
    lineHeight: "1.4"
  label-sm:
    fontFamily: Inter Tight
    fontSize: 14px
    fontWeight: "400"
    lineHeight: "1.4"
  caption:
    fontFamily: Inter Tight
    fontSize: 12px
    fontWeight: "400"
    lineHeight: "1.4"
    letterSpacing: 0.08em
  headline-display-tablet:
    fontFamily: Libre Caslon Text
    fontSize: 48px
    fontWeight: "400"
    lineHeight: "1.08"
    letterSpacing: -0.02em
  headline-lg-tablet:
    fontFamily: Libre Caslon Text
    fontSize: 44px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
  headline-md-tablet:
    fontFamily: Libre Caslon Text
    fontSize: 36px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
  headline-display-phone:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: "400"
    lineHeight: "1.08"
    letterSpacing: -0.02em
  headline-lg-phone:
    fontFamily: Libre Caslon Text
    fontSize: 36px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
  headline-md-phone:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: "400"
    lineHeight: "1.2"
    letterSpacing: -0.03em
rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 1000px
spacing:
  5xs: 2px
  4xs: 4px
  3xs: 6px
  2xs: 8px
  xs: 12px
  s: 16px
  m: 20px
  l: 24px
  xl: 32px
  2xl: 40px
  3xl: 48px
  4xl: 60px
  5xl: 80px
  6xl: 100px
  7xl: 120px
  8xl: 160px
  container-max: 1440px
  container-pad: 72px
  column-gap: 110px
  section-pad: 100px
  section-pad-large: 160px
  tablet:
    container-pad: 32px
    column-gap: 48px
    section-pad: 80px
    section-pad-large: 120px
  phone:
    container-pad: 20px
    section-pad: 64px
    section-pad-large: 96px
motion:
  state-change:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  color-change:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: ease
  accordion-open:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  tab-change:
    duration: 450ms
    delay: 0ms
    timingFunction: ease
  image-zoom:
    duration: 800ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  card-lift:
    duration: 500ms
    delay: 0ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.s}"
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.white}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.s}"
  button-light-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
  button-ghost-hover:
    textColor: "{colors.secondary}"
  button-icon-box:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: 2px
    size: 20px
  navbar:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xs}"
    height: 77px
  nav-dropdown:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  hero-card:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
    typography: "{typography.headline-display}"
    rounded: "{rounded.xl}"
  card-cream:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.l}"
  card-dark:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "{spacing.l}"
  card-dark-title:
    textColor: "{colors.primary}"
    typography: "{typography.title-lg}"
  section-dark:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.white}"
    padding: "{spacing.section-pad}"
  stat-number:
    textColor: "{colors.primary}"
    typography: "{typography.headline-lg}"
  icon-box:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: 60px
  icon-box-lilac:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
  icon-box-mint:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
  icon-box-sand:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
  icon-box-ice:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.ink}"
  tag-pill:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 10px
  save-tag:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: "{spacing.4xs}"
  pricing-tab:
    textColor: "{colors.paragraph}"
    typography: "{typography.body-lg}"
    padding: "{spacing.2xs}"
  pricing-tab-active:
    textColor: "{colors.ink}"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.s}"
  input-field-error:
    textColor: "{colors.error}"
  form-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  input-placeholder:
    backgroundColor: "{colors.white}"
    textColor: "{colors.placeholder-text}"
  price-old:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.paragraph-light}"
  divider:
    backgroundColor: "{colors.stroke}"
    height: 1px
  image-placeholder:
    backgroundColor: "{colors.placeholder}"
    rounded: "{rounded.xl}"
  section-dark-text:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.white-muted}"
    typography: "{typography.body-md}"
  impact-bar:
    backgroundColor: "{colors.bar-cap}"
    rounded: 7px
    width: 14px
    height: 210px
  impact-bar-column:
    backgroundColor: "{colors.bar-column}"
    width: 14px
  impact-bar-base:
    backgroundColor: "{colors.bar-base}"
    width: 14px
  inline-picture:
    backgroundColor: "{colors.placeholder}"
    rounded: "{rounded.sm}"
    width: 120px
    height: 40px
  page-hero:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-display}"
    padding: "{spacing.8xl}"
  detail-stats:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-lg}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  step-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.title-lg}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  more-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.title-lg}"
    rounded: "{rounded.lg}"
    padding: "{spacing.l}"
  side-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    width: 380px
  nav-link-current:
    textColor: "{colors.secondary}"
  form-success:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.3xl}"
  footer:
    backgroundColor: "{colors.white}"
    textColor: "{colors.paragraph}"
    typography: "{typography.body-sm}"
---

# Re-THInK Design System

## Overview

Re-THInK is a tourism consulting company: **R**esponsible **T**ourism, **H**ospitality, **I**ntelligent **T**echnology and **K**nowledge. The site should feel like a calm, well-edited report from people who have walked the land: **editorial, grounded and quietly confident**. It speaks to tourism offices, hotels, tour operators and park authorities, so it must look professional and trustworthy without feeling corporate.

The look pairs a classic serif (Libre Caslon Text) for headlines with a clean grotesque (Inter Tight) for everything else. Large, airy white sections alternate with deep forest-green sections, and a single fresh leaf-green accent (`primary`) marks the words and numbers that matter. Pictures are landscapes and people at work, always slightly muted and green-toned so they sit under the brand colours instead of competing with them. Until the team's own photos are added, every picture is a drawn landscape illustration in the same muted tones (see **Imagery** under Components), so the layout already looks finished.

## Colors

The palette comes from a forest at dusk: deep greens, warm paper and one bright leaf.

- **Primary — Fresh Leaf (#98ffa1):** The single accent. Used for italic accent words in headlines, big impact numbers and titles on dark cards. Only on dark backgrounds (`deep`, `forest`, `pine`); never as text on white.
- **Secondary — Deep Forest (#224032):** Hover state of dark buttons, active underlines, links in articles, list dots and small labels on light pages.
- **Ink (#111113):** All headings and the default button colour. Near-black, never pure black.
- **Paragraph (#555e6b):** Body text and section labels on light backgrounds. `paragraph-light` (#aaafb5) is only for struck-through old prices (decorative); form placeholders use `placeholder-text` (#707071) so they stay readable.
- **Cream (#f4f0ec):** The warm "paper" surface for cards and alternate sections (Why choose us, Testimonials, related posts, form card).
- **Deep (#112522), Forest (#1f322f), Pine (#223e3a):** The dark layer. `deep` for full dark sections (Impact, Case studies, Values), `forest` for the hero and CTA backgrounds, `pine` for cards sitting on cream or deep.
- **Tints — Lilac (#ead3fc), Mint (#a4f7d2), Sand (#eeeaea), Ice (#e5ebf6):** Only for icon boxes, tag pills and small badges, to tell four items apart (they map to the four pillars: Regenerative Tourism, Hospitality, Intelligent Technology, Knowledge).
- **Stroke (#dbdbdb):** 1px dividers and card outlines on light surfaces. On dark surfaces use white at 15% opacity (`#ffffff26`).
- **White-muted (#d2d7d6):** Secondary text on dark sections.
- **Error (#b3261e):** Form validation messages and invalid field borders only.

## Typography

- **Headlines — Libre Caslon Text, regular (400):** Always regular weight, tight letter-spacing (-0.02em for the hero, -0.03em elsewhere) and `text-wrap: balance`. Headings use Title Case. One or two words per heading may be set in *italic* and coloured `primary` (on dark) — the brand's signature gesture (e.g. "Toward Regenerative *Tourism Futures*").
- **Rendering:** Text uses the browser's default rendering. Don't force thin font smoothing (`-webkit-font-smoothing: antialiased`); it makes the serif headlines look too light compared with the intended design.
- **Body — Inter Tight, 400:** 16px at 1.46 line height; 18px (`body-lg`) for intros and lead paragraphs. Long-form articles use 18px at 1.6.
- **Labels — Inter Tight:** Section labels are 14px UPPERCASE in `paragraph` colour (e.g. "OUR SERVICE"), sitting 24px above the heading. Buttons and names use weight 500.
- **Numbers:** Statistics use the serif (`headline-lg`/`headline-md`) so they read as part of the story, not a dashboard.
- **Responsive sizes:** Headline sizes step down at 991px (the `*-tablet` tokens) and 767px (the `*-phone` tokens); below 479px h1 is 36px and h2 32px. Body text stays 16px everywhere.

## Layout

- **Container:** Max 1440px wide with 72px side padding (32px tablet, 20px phone). Content inside spans 1296px on desktop.
- **Vertical rhythm:** Sections use 100px top/bottom padding (`section-pad`), or 160px (`section-pad-large`) where a section opens a new chapter. Tablet 80/120px, phone 64/96px.
- **Columns:** Two-column layouts use a 110px gap (48px on tablet). Card grids use a 20px gap; four cards per row on desktop, two on tablet, one (or a swipeable row at 85% of the screen width) on phones.
- **Breakpoints:** 991px (tablet: columns stack, navigation becomes a menu button), 767px (phone), 479px (small phone).
- **Inner pages:** Start with a `page-hero` (160px top padding, 80px bottom; 120px/60px tablet): an UPPERCASE label, a `headline-display` heading whose second line is italic, an optional 18px intro (max 640px) and buttons. Detail pages add a "← All …" back link above the title.
- **Hero:** A rounded `hero-card` inset 16px from the screen edges, with the heading block on the left, a small white data card on the right and a frosted call-to-action card bottom-left.
- **Never scroll sideways.** Sliders and the plan tabs may scroll inside themselves; the page never does.

## Elevation & Depth

The design is mostly **flat and tonal**: hierarchy comes from surface colour (white → cream → pine → deep) and 1px strokes, not shadows.

- Shadows appear only on floating things: the scrolled navigation bar and dropdowns (`0 12px 40px #1111131a`), the hero data card (`0 10px 30px #11252226`) and challenge cards on hover (`0 14px 28px -20px #11252229`).
- Glass panels (hero call-to-action, service card captions) use translucent white or deep green with `backdrop-filter: blur`.
- Photos carry a soft dark-green gradient overlay so white text on them always passes contrast.
- Illustrations get their depth from soft light and shade: wide, low-opacity radial "mist" pools (opacity at most 0.35) placed where a photo would be lighter or darker. Keep them soft. Strong or small pools look blotchy, and they must never sit on a face.

## Shapes

- **Cards and images:** 16px (`rounded.xl`) corners — every photo, hero, card and form card.
- **Navigation bar, dropdowns, side cards:** 12px (`rounded.lg`).
- **Buttons, icon boxes, inputs:** 6px (`rounded.sm`) — crisp, not pill-shaped.
- **Tags and badges:** fully rounded pills (`rounded.full`).
- **Arrow box inside buttons:** a 20px square with 2px corners.
- Decorative shapes are soft: rolling hills, rounded bar caps in the impact chart, simple line icons.
- **Inline pictures** in the About headline are 120×40px (the middle one about 100px wide) with 6px corners, sitting on the text baseline between words.

## Motion & Micro-interaction

Motion is smooth and unhurried, matching the calm brand. Nothing bounces.

- **Buttons (`state-change`, 400ms):** The label rolls up to reveal a copy of itself, and the arrow slides out to the top right while a new arrow slides in. Background colour fades with `color-change`.
- **Menus (`surface-enter`, 300ms):** Dropdowns fade and slide down 8px; the mobile menu fades in.
- **Accordions and tabs (`accordion-open`, `tab-change`):** FAQ answers and "why choose us" cards expand by height and fade; plan tabs cross-fade.
- **Images (`image-zoom`, 800ms):** Card images scale to 104% on hover.
- **Cards (`card-lift`, 500ms):** Challenge cards lift 4px on hover.
- **Ambient:** The partner-logo row scrolls slowly in a loop, and the "Scroll More" arrow nudges gently.
- **In-page links** glide to their section with smooth scrolling done in script. Never set `scroll-behavior: smooth` on the whole page: it delays every jump, including the one back to the top, and the fixed navigation lands in the wrong place.
- **Forms:** Sending shows a short wait (about 0.6s) before the thank-you panel replaces the form.
- **Respect `prefers-reduced-motion`:** all animation and transitions are reduced to near-zero, and in-page links jump instead of gliding.

## Voice & Content Strategy

- **Tone of voice:** Practical, warm and honest. Speak like an experienced adviser on a site visit — short sentences, real examples, no jargon or hype. Avoid exclamation marks except in a thank-you message.
- **Capitalization:** Headings and buttons in Title Case ("Book a Consultation", "Explore All Service"); section labels in UPPERCASE; body text in sentence case.
- **Terminology:** "Destination", "place", "visitors", "residents", "local people", "partners". Write the brand as "Re-THInK" exactly (capital R, T, H, I, K; lowercase n). The four pillars are always "Regenerative Tourism", "Hospitality", "Intelligent Technology" and "Knowledge".
- **Button labels:** Verb + outcome: "Book a Consultation", "Read More About Us", "Explore Service", "Get Started", "Send Message". "Let's Talk" is reserved for the navigation bar.
- **Empty, loading and error states:** Errors say what to fix in plain words ("Please enter a valid email address."). Success states thank the person and say what happens next ("A Re-THInK adviser will reply within one working day.").
- **Numbers, dates and units:** Dates as "March 12, 2026"; prices as "$1,299 USD / month"; percentages without a space ("34%"); multipliers with the × sign ("2.1×").

## Components

- **Buttons** — `button-primary` (ink, white text), `button-light` (white, for dark backgrounds), `button-ghost` (text only). Padding is 16px top/bottom, 28px left and 20px right; every button ends with the 20px `button-icon-box` arrow. Hover: primary turns `secondary`, light turns `cream`, ghost text turns `secondary`.
- **Navigation** — `navbar`: fixed 40px from the top, 12px padding, logo left, menu centred, "Let's Talk" right. At the very top of the page it is fully transparent: no background, white text, blending into the hero (on light inner pages the text is ink). As soon as the page scrolls more than 40px it fades (400ms) into a solid white bar with ink text and a soft shadow (`0 12px 40px #1111131a`); scrolling back to the top makes it transparent again. An open mobile menu always uses the solid white bar. Dropdowns (`nav-dropdown`) list links in the 32px serif with a picture on the right.
- **Cards** — `card-cream` for pillars, steps, service rows and side panels; `card-dark` (pine, `primary` titles) for challenges, "why choose us" and values. Service cards are full photos with a dark glass caption panel.
- **Icon boxes** — `icon-box` 60px squares with a 36px line icon; tinted variants `icon-box-lilac`, `-mint`, `-sand`, `-ice`, used in that order for the four pillars.
- **Tags** — `tag-pill` for blog categories (lilac, mint or sand) and `save-tag` for pricing discounts.
- **Statistics** — `stat-number` in Fresh Leaf on dark sections; in `secondary` or ink on light pages, separated by 1px stroke lines.
- **Pricing** — underline tabs (`pricing-tab`, 2px stroke, active line in `secondary`), a cream "What's included" box with a two-column list, and a photo with a mint session counter and a lilac pill.
- **Forms** — `input-field` on a `form-card`; 1px stroke border turning `secondary` on focus and `error` when invalid, with the message below the field. The submit button is a full-width `button-primary`.
- **Section header** — UPPERCASE label, 24px gap, then a `headline-lg` heading; centred for showcase sections, left-aligned beside content.
- **Impact bar chart** — the band (210px tall, 120px on phones) closing the dark Impact section: 68 bars, 14px wide, one every 21.28px across the full width. Each bar is a column fading in from `deep` at 37px to `bar-column` and then #5d6d68, with a rounded front bar (7px radius) on top whose cap sits 83–93px from the top of the band. The front bar runs from #8f9c98 at the cap through `bar-cap` (#98a49f) to `bar-base` (#6e8179) at the bottom. The caps vary only a few pixels in height; it reads as a calm, nearly level skyline, not a wave.
- **Imagery** — until real photos are added, pictures are drawn landscapes (terraces, lakes, coasts, villages, forest) in muted, slightly desaturated greens, browns and greys, with soft mist pools for light. The Hospitality picture is an eco-lodge bamboo screen (vertical slats) between two green foliage walls, with a small moss panel. People are simple abstract portraits (head, hair and shoulders on a dark warm background), never realistic faces. Replace them with real photos using the sizes in the photo list (DAFTAR-FOTO.md); keep the same muted, green-toned grading.
- **Page parts (inner pages)** — `detail-stats` (cream band, serif numbers, 1px dividers between them), `step-card` (numbered steps, four per row), `more-card` ("Explore our other services", "More case studies"; cream, picture 16:10, serif title, "Read More" arrow), `side-card` (380px sticky panel beside article text with a summary and a full-width button), and rich article text (18px at 1.6, 32px serif subheadings with a stroke line above, italic serif pull quotes between stroke lines).
- **Page templates** — About (page hero, wide picture with a mint stat badge, "What our name means" cards for R·T / H / I / K, story, four steps, stats, dark values section, team, testimonials, FAQ, call to action); Services (four alternating cream rows: picture, icon box, title, tags, outcomes, two buttons) with one detail page per service; Case Studies (cream list cards: picture, text, white stats strip, client quote) with detail pages; Pricing (plan tabs, partner logos, four "every plan includes" cards); Blog (featured dark-overlay card, two side items, a grid of three per row) with article pages; Contact (picture with a "We reply within one working day" badge, contact details, form card); and a Not Found page with a large italic "404".
- **Contact form** — required fields: name, email and message; optional: organisation, organisation type, service and plan. Coming from a "Get Started" plan button or a service page pre-selects that plan or service. Invalid fields get an `error` border and a one-line message below; a successful send swaps the form for a `form-success` panel with a mint check circle and a "Send another message" button.
- **Navigation, current page** — the menu link for the page being viewed turns `secondary` (`nav-link-current`) and gets a leading "— " in the dropdowns.
- **Pricing tabs block** — keeps an empty spacer at its top and bottom, so there is one extra 40px gap above the tabs and below the plan, as in the reference layout.
- **Footer** — white, with the dark logo, a newsletter field, link columns (Explore, More, Services, Social) and a cream bottom bar with "Back to top".

## Do's and Don'ts

- Do keep headlines in the regular-weight serif; never bold them.
- Do use the italic leaf-green accent for at most one phrase per heading, and only on dark backgrounds.
- Do alternate light (white or cream) and dark (deep) sections to pace long pages.
- Do keep photos muted and green-toned with a soft dark overlay where text sits on top.
- Do keep every button's arrow box; it is part of the brand.
- Do keep illustrations muted, soft and calm; replace them with real, licensed photos as soon as they exist.
- Don't use the `primary` leaf green for text on white or cream — it fails contrast.
- Don't introduce new accent colours; use the four tints only for icon boxes, tags and badges.
- Don't round buttons into pills or square off cards; keep 6px for controls and 16px for surfaces.
- Don't use heavy drop shadows on cards; depth comes from surface colour.
- Don't let any page scroll sideways on a phone.
- Don't use another site's photos, logos or copy; only Re-THInK's own, licensed or client-approved material.
- Don't force thin font smoothing or page-wide smooth scrolling.
