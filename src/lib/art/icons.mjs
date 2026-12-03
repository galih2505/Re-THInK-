// Thin line icons drawn for this site.
const s = (body, vb = 40, sw = 1.3) =>
  `<svg viewBox="0 0 ${vb} ${vb}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const icon = {
  leaf: s('<path d="M8 32 C8 14 20 8 33 7 C33 22 26 33 10 31 Z"/><path d="M8 32 L24 16"/><path d="M15 25 h6 M19 21 h5"/>'),
  globe: s('<circle cx="20" cy="20" r="13"/><ellipse cx="20" cy="20" rx="6" ry="13"/><path d="M7 20 h26 M9 13 h22 M9 27 h22"/>'),
  compass: s('<circle cx="20" cy="20" r="13"/><path d="M25 15 L22 22 L15 25 L18 18 Z"/><circle cx="20" cy="20" r="1"/>'),
  chip: s('<rect x="12" y="12" width="16" height="16" rx="2"/><rect x="16" y="16" width="8" height="8"/><path d="M16 8 v4 M20 8 v4 M24 8 v4 M16 28 v4 M20 28 v4 M24 28 v4 M8 16 h4 M8 20 h4 M8 24 h4 M28 16 h4 M28 20 h4 M28 24 h4"/>'),
  book: s('<path d="M20 12 C16 9 11 9 7 10 V30 C11 29 16 29 20 32 C24 29 29 29 33 30 V10 C29 9 24 9 20 12 Z"/><path d="M20 12 V32"/>'),
  coil: s('<path d="M11 9 H29 M11 9 C7 9 7 14 11 14 H29 C33 14 33 19 29 19 H11 C7 19 7 24 11 24 H29 C33 24 33 29 29 29 H11 C7 29 7 33 11 33 H33"/>'),
  chain: s('<circle cx="11" cy="29" r="3.2"/><circle cx="14.5" cy="25.5" r="3.2"/><circle cx="18" cy="22" r="3.2"/><circle cx="21.5" cy="18.5" r="3.2"/><circle cx="25" cy="15" r="3.2"/><circle cx="28.5" cy="11.5" r="3.2"/>'),
  badge: s('<path d="M20 6 L23 9.5 L27.5 8.5 L28.5 13 L33 14.5 L31.5 19 L34 23 L30 25.5 L30 30 L25.5 30 L23 34 L20 31 L17 34 L14.5 30 L10 30 L10 25.5 L6 23 L8.5 19 L7 14.5 L11.5 13 L12.5 8.5 L17 9.5 Z"/>'),
  rings: s('<ellipse cx="13" cy="20" rx="6" ry="10"/><ellipse cx="20" cy="20" rx="6" ry="10"/><ellipse cx="27" cy="20" rx="6" ry="10"/>'),
  venn3: s('<circle cx="20" cy="15" r="7"/><circle cx="15" cy="23" r="7"/><circle cx="25" cy="23" r="7"/>'),
  venn4: s('<circle cx="15" cy="15" r="7"/><circle cx="25" cy="15" r="7"/><circle cx="15" cy="25" r="7"/><circle cx="25" cy="25" r="7"/>'),
  flower: s('<circle cx="20" cy="13" r="6"/><circle cx="20" cy="27" r="6"/><circle cx="13" cy="20" r="6"/><circle cx="27" cy="20" r="6"/><circle cx="20" cy="20" r="2"/>'),
  chevrons: s('<path d="M10 9 L21 20 L10 31 M15 9 L26 20 L15 31 M20 9 L31 20 L20 31"/>'),
  grid3d: s('<path d="M14 9 H26 L32 31 H8 Z"/><path d="M17 9 L14 31 M20 9 V31 M23 9 L26 31 M12 16 H28 M10.5 23 H29.5"/>'),
  spiral: s('<circle cx="20" cy="20" r="13"/><circle cx="22" cy="18" r="9"/><circle cx="23.5" cy="16.5" r="5.5"/><circle cx="24.5" cy="15.5" r="2.5"/>'),
  knot: s('<path d="M8 20 C8 10 32 30 32 20 C32 10 8 30 8 20 Z"/><path d="M20 7 C10 7 30 33 20 33 C10 33 30 7 20 7 Z"/>'),
  nest: s('<path d="M20 8 L33 31 H7 Z"/><path d="M20 14 L28.5 29 H11.5 Z"/><path d="M20 20 L24 27 H16 Z"/>'),
  lens: s('<circle cx="17" cy="17" r="9"/><path d="M24 24 L32 32 M12 15 h10 M12 18 h10 M13 21 h7"/>'),
  ascend: s('<circle cx="15" cy="25" r="6"/><circle cx="19" cy="21" r="6"/><circle cx="23" cy="17" r="6"/><path d="M11 29 L8 32"/>'),
  stack: s('<path d="M10 12 H24 V30 H10 Z M14 9 H28 V27 M18 6 H32 V24"/><path d="M13 16 h8 M13 20 h8 M13 24 h8"/>'),
  bars: s('<rect x="8" y="8" width="24" height="24"/><path d="M14 32 V14 H32 M20 32 V20 H32 M26 32 V26 H32"/>'),
  wave: s('<path d="M6 16 Q11 11 16 16 T26 16 T36 16 M6 22 Q11 17 16 22 T26 22 T36 22 M6 28 Q11 23 16 28 T26 28 T36 28"/>'),
  mountain: s('<path d="M5 31 L16 13 L22 22 L26 17 L35 31 Z"/><circle cx="28" cy="10" r="3"/>'),
};

export const ui = {
  arrowUpRight: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M6.5 13.5 L13.5 6.5 M8 6.5 H13.5 V12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12 H5 M11 6 L5 12 L11 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12 H19 M13 6 L19 12 L13 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowDown: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4 V20 M6 14 L12 20 L18 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20 V4 M6 10 L12 4 L18 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronDown: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4.5 6.5 L8 10 L11.5 6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5 V19 M5 12 H19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12 H19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  ring: `<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="4.5" fill="none" stroke="#98ffa1" stroke-width="1.8"/></svg>`,
  check: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M1 8 H15 M8 3 V13 M4 8 V6 M12 8 V10" fill="none" stroke="#555e6b" stroke-width="1" stroke-linecap="round" stroke-dasharray="1.5 1.5"/><circle cx="8" cy="8" r="1.6" fill="#555e6b"/></svg>`,
  clock: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="7" fill="#111113"/><path d="M8 4 V8 L11 9.5" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  shield: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 2.5 L16 5 V9.5 C16 13.5 13.5 16.3 10 17.5 C6.5 16.3 4 13.5 4 9.5 V5 Z" fill="none" stroke="#98ffa1" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  lock: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="4.5" y="8.5" width="11" height="9" rx="2" fill="none" stroke="#98ffa1" stroke-width="1.4"/><path d="M7 8.5 V6.5 A3 3 0 0 1 13 6.5 V8.5" fill="none" stroke="#98ffa1" stroke-width="1.4"/><circle cx="10" cy="13" r="1.1" fill="#98ffa1"/></svg>`,
  quote: `<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false"><path d="M4 4 H26 V30 C26 44 18 52 8 56 L5 51 C12 47 15 42 15 34 H4 Z M34 4 H56 V30 C56 44 48 52 38 56 L35 51 C42 47 45 42 45 34 H34 Z" fill="none" stroke="#111113" stroke-width="2"/></svg>`,
  play: `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M8 4 L28 16 L8 28 Z" fill="#fff"/></svg>`,
};

/** The Re-THInK logo mark: a leaf inside a ring of nodes (responsible travel + technology). */
export const logoMark = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 27 C12 17 19 12 28 12 C28 21 23 28 13 28 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12.5 27.5 L22 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="20" cy="3" r="2" fill="currentColor"/><circle cx="37" cy="20" r="2" fill="currentColor"/><circle cx="3" cy="20" r="2" fill="currentColor"/><circle cx="20" cy="37" r="2" fill="currentColor"/></svg>`;
