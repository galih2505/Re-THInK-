// Illustrated placeholder scenes (inline SVG) used instead of photographs.
// Every scene is drawn from simple shapes so the page needs no image files.

let uid = 0;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function ridge(r, w, baseY, amp, steps, jag = 0.5) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = (w / steps) * i;
    const y =
      baseY -
      amp * (0.55 + 0.45 * Math.sin(i * 0.9 + r() * 2)) * (1 - jag + jag * r());
    pts.push([x, y]);
  }
  let d = `M0 ${baseY + 400} L0 ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`;
  }
  d += ` L${w} ${pts[pts.length - 1][1].toFixed(1)} L${w} ${baseY + 400} Z`;
  return d;
}

function trees(r, w, baseY, count, h, color) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const th = h * (0.6 + r() * 0.6);
    const tw = th * 0.42;
    const y = baseY + r() * h * 0.5;
    out += `<path d="M${x.toFixed(1)} ${(y - th).toFixed(1)} L${(x + tw / 2).toFixed(1)} ${y.toFixed(1)} L${(x - tw / 2).toFixed(1)} ${y.toFixed(1)} Z" fill="${color}"/>`;
  }
  return out;
}

function palms(r, w, baseY, count, h, color) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const top = baseY - h * (0.7 + r() * 0.5);
    out += `<path d="M${x} ${baseY} Q${x + 8} ${(baseY + top) / 2} ${x + 4} ${top}" stroke="${color}" stroke-width="5" fill="none"/>`;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + r();
      const len = h * 0.35;
      const ex = x + 4 + Math.cos(a) * len;
      const ey = top + Math.sin(a) * len * 0.5 + 8;
      out += `<path d="M${x + 4} ${top} Q${(x + 4 + ex) / 2} ${top - 14} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${color}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    }
  }
  return out;
}

/**
 * scene({ kind, sky:[top,bottom], sun, layers:[...colors], water, accent, seed })
 * Returns an absolutely-positioned SVG that covers its box like a photo.
 */
export function scene(o = {}) {
  const id = `sc${++uid}`;
  const W = 1200;
  const H = 800;
  const r = rng(o.seed || uid * 7919);
  const sky = o.sky || ['#cfd8d2', '#eef0e8'];
  const layers = o.layers || ['#8fa592', '#5f7a66', '#3d5646', '#243a30'];
  const cls = o.className ? ` class="${o.className}"` : ' class="scene"';
  let body = '';
  body += `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>`;
  if (o.water) {
    body += `<linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.water[0]}"/><stop offset="1" stop-color="${o.water[1]}"/></linearGradient>`;
  }
  body += `<radialGradient id="${id}g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${o.sun || '#fff4d6'}" stop-opacity=".9"/><stop offset="1" stop-color="${o.sun || '#fff4d6'}" stop-opacity="0"/></radialGradient></defs>`;
  body += `<rect width="${W}" height="${H}" fill="url(#${id}s)"/>`;
  const sunX = o.sunX ?? 820;
  const sunY = o.sunY ?? 250;
  if (o.sun !== false) {
    body += `<circle cx="${sunX}" cy="${sunY}" r="260" fill="url(#${id}g)"/>`;
    body += `<circle cx="${sunX}" cy="${sunY}" r="54" fill="${o.sun || '#fff4d6'}" opacity=".85"/>`;
  }
  const kind = o.kind || 'valley';
  const n = layers.length;
  const horizon = o.horizon ?? 420;

  if (kind === 'coast') {
    body += `<path d="${ridge(r, W, horizon - 10, 90, 6)}" fill="${layers[0]}"/>`;
    body += `<rect y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#${id}w)"/>`;
    for (let i = 0; i < 9; i++) {
      const y = horizon + 30 + i * 32;
      body += `<path d="M${r() * 300} ${y} h${300 + r() * 500}" stroke="#ffffff" stroke-opacity=".18" stroke-width="3"/>`;
    }
    body += `<path d="M0 ${H} L0 ${H - 170} Q400 ${H - 250} 800 ${H - 190} T${W} ${H - 230} L${W} ${H} Z" fill="${layers[n - 2]}"/>`;
    body += palms(r, W, H - 190, 4, 230, layers[n - 1]);
    body += `<path d="M0 ${H} L0 ${H - 90} Q500 ${H - 140} ${W} ${H - 100} L${W} ${H} Z" fill="${layers[n - 1]}"/>`;
  } else if (kind === 'lake') {
    body += `<path d="${ridge(r, W, horizon - 40, 230, 5, 0.8)}" fill="${layers[0]}"/>`;
    body += `<path d="${ridge(r, W, horizon, 140, 7)}" fill="${layers[1]}"/>`;
    body += `<rect y="${horizon + 20}" width="${W}" height="${H - horizon}" fill="url(#${id}w)"/>`;
    for (let i = 0; i < 6; i++) {
      body += `<path d="M${200 + r() * 600} ${horizon + 50 + i * 40} h${120 + r() * 260}" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>`;
    }
    body += trees(r, W, H - 150, 26, 160, layers[n - 2]);
    body += `<path d="M0 ${H} L0 ${H - 110} Q600 ${H - 170} ${W} ${H - 120} L${W} ${H} Z" fill="${layers[n - 1]}"/>`;
  } else if (kind === 'forest') {
    for (let i = 0; i < n; i++) {
      const base = horizon - 60 + i * 110;
      body += `<path d="${ridge(r, W, base, 80, 8)}" fill="${layers[i]}"/>`;
      body += trees(r, W, base + 10, 18 + i * 6, 120 + i * 50, layers[i]);
    }
  } else if (kind === 'bamboo') {
    // eco-lodge bamboo screen between two green walls of foliage
    body += `<rect width="${W}" height="${H}" fill="${layers[0]}"/>`;
    body += `<rect x="${W * 0.62}" width="${W * 0.38}" height="${H}" fill="${layers[1]}"/>`;
    for (let i = 0; i < 90; i++) {
      const x = r() * W;
      const y = r() * H * 0.7;
      const rad = 18 + r() * 40;
      body += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(0)}" fill="${r() > 0.5 ? layers[2] : layers[3]}" opacity=".35"/>`;
    }
    body += `<rect x="135" y="150" width="150" height="230" rx="6" fill="#f2f0e6"/><rect x="147" y="162" width="126" height="206" rx="4" fill="${o.accent || '#a9c23f'}"/>`;
    body += `<rect x="395" width="386" height="${H}" fill="#2a2418"/>`;
    for (let x = 398; x < 778; x += 38) body += `<rect x="${x}" width="32" height="${H}" fill="${layers[4]}"/><rect x="${x + 4}" width="6" height="${H}" fill="#ffffff" opacity=".12"/>`;
    body += `<rect y="${H * 0.62}" width="${W}" height="${H * 0.38}" fill="${layers[5]}"/>`;
  } else if (kind === 'terraces') {
    body += `<path d="${ridge(r, W, horizon - 30, 200, 5, 0.7)}" fill="${layers[0]}"/>`;
    for (let i = 1; i < n; i++) {
      const base = horizon + (i - 1) * 120;
      body += `<path d="${ridge(r, W, base, 70, 9, 0.3)}" fill="${layers[i]}"/>`;
      for (let k = 0; k < 4; k++) {
        const y = base + 18 + k * 24;
        body += `<path d="M0 ${y} Q300 ${y - 26} 600 ${y - 6} T${W} ${y - 18}" stroke="${o.accent || '#cfe39a'}" stroke-opacity=".35" stroke-width="3" fill="none"/>`;
      }
    }
  } else if (kind === 'village') {
    body += `<path d="${ridge(r, W, horizon - 20, 160, 6)}" fill="${layers[0]}"/>`;
    body += `<path d="${ridge(r, W, horizon + 80, 90, 8)}" fill="${layers[1]}"/>`;
    for (let i = 0; i < 7; i++) {
      const x = 60 + i * 165 + r() * 40;
      const y = horizon + 210 + r() * 60;
      const w = 90 + r() * 40;
      const h = 70 + r() * 30;
      body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${layers[2] || layers[1]}"/>`;
      body += `<path d="M${x - 14} ${y} L${x + w / 2} ${y - 60} L${x + w + 14} ${y} Z" fill="${o.accent || '#9a5b3a'}"/>`;
      body += `<rect x="${x + w / 2 - 10}" y="${y + h - 36}" width="20" height="36" fill="${layers[n - 1]}" opacity=".7"/>`;
    }
    body += `<path d="M0 ${H} L0 ${H - 120} Q600 ${H - 170} ${W} ${H - 130} L${W} ${H} Z" fill="${layers[n - 1]}"/>`;
  } else {
    // valley
    for (let i = 0; i < n; i++) {
      const base = horizon - 40 + i * 120;
      body += `<path d="${ridge(r, W, base, 170 - i * 25, 6 + i)}" fill="${layers[i]}"/>`;
    }
    if (o.trees !== false) body += trees(r, W, H - 120, 14, 120, layers[n - 1]);
  }

  // optional soft light pools: [x, y, radius, colour, opacity]
  (o.glows || []).forEach(([gx, gy, gr, gc, go], k) => {
    body += `<radialGradient id="${id}p${k}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${gc}" stop-opacity="${go}"/><stop offset="1" stop-color="${gc}" stop-opacity="0"/></radialGradient><ellipse cx="${gx}" cy="${gy}" rx="${gr}" ry="${gr * 0.7}" fill="url(#${id}p${k})"/>`;
  });
  if (o.cliff) {
    // a dark headland rising on the right-hand side
    body += `<path d="M${W * 0.6} 0 L${W} 0 L${W} ${H * 0.72} Q${W * 0.78} ${H * 0.7} ${W * 0.66} ${H * 0.6} Q${W * 0.56} ${H * 0.3} ${W * 0.6} 0 Z" fill="${o.cliff}"/>`;
  }
  if (o.haze) {
    body += `<rect width="${W}" height="${H}" fill="${o.haze}"/>`;
  }
  return `<svg${cls} viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** Abstract portrait (no real person) for testimonials and avatars. */
export function portrait(o = {}) {
  const bg = o.bg || '#4a4743';
  const skin = o.skin || '#c99a7a';
  const hair = o.hair || '#2d2119';
  const top = o.top || '#b39a7c';
  const cls = o.className ? ` class="${o.className}"` : ' class="scene"';
  const long = o.long ? `<path d="M118 120 Q100 250 120 330 L280 330 Q300 250 282 120 Z" fill="${hair}"/>` : '';
  let glows = '';
  (o.glows || []).forEach(([gx, gy, gr, gc, go], k) => {
    const gid = `pg${++uid}`;
    glows += `<radialGradient id="${gid}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${gc}" stop-opacity="${go}"/><stop offset="1" stop-color="${gc}" stop-opacity="0"/></radialGradient><ellipse cx="${gx}" cy="${gy}" rx="${gr}" ry="${gr * 0.7}" fill="url(#${gid})"/>`;
  });
  return `<svg${cls} viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="480" fill="${bg}"/><circle cx="200" cy="150" r="190" fill="#ffffff" opacity=".05"/>${long}<path d="M72 480 Q82 336 200 322 Q318 336 328 480 Z" fill="${top}"/><path d="M170 270 L230 270 L226 330 Q200 352 174 330 Z" fill="${skin}"/><ellipse cx="200" cy="200" rx="70" ry="86" fill="${skin}"/><path d="M128 190 Q130 106 200 104 Q272 106 272 190 Q262 140 200 136 Q140 140 128 190 Z" fill="${hair}"/>${glows}</svg>`;
}
