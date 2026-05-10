import type { Kit } from './data';

const JP = {
  outline: 'M20,8 L33,14 C38,3 62,3 67,14 L80,8 L98,25 L88,41 L76,33 L76,88 Q76,94 70,96 L30,96 Q24,94 24,88 L24,33 L12,41 L2,25 Z',
  lsl: 'M20,8 L33,14 L24,33 L12,41 L2,25 Z',
  rsl: 'M80,8 L67,14 L76,33 L88,41 L98,25 Z',
  body: 'M33,14 C38,3 62,3 67,14 L76,33 L76,88 Q76,94 70,96 L30,96 Q24,94 24,88 L24,33 Z',
};

let _jid = 0;

export function darken(hex: string, amt: number): string {
  if (!hex || hex.length < 7) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return '#' + [r, g, b].map(v => Math.max(0, v - amt).toString(16).padStart(2, '0')).join('');
}

export function gkKit(kit: Kit): Kit {
  return {
    ...kit,
    body: darken(kit.body, 22),
    sleeve: darken(kit.sleeve || kit.body, 22),
    stripeType: undefined,
  };
}

export function jerseyIcon(kit: Kit, sz = 44, num: number | null = null): string {
  const { body = '#c00', sleeve, collar = 'v', stripeColor = null, stripeType = null } = kit;
  const sl = sleeve || body;
  const id = 'j' + (++_jid);
  const isWhite = /^#(fff|ffffff)$/i.test(body.trim());
  const isWhiteSl = /^#(fff|ffffff)$/i.test(sl.trim());

  let defs = '<defs>';
  let bodyFill = body;

  if (stripeType === 'vertical' && stripeColor) {
    defs += `<pattern id="${id}p" x="0" y="0" width="12" height="100" patternUnits="userSpaceOnUse"><rect width="6" height="100" fill="${body}"/><rect x="6" width="6" height="100" fill="${stripeColor}"/></pattern>`;
    bodyFill = `url(#${id}p)`;
    defs += `<clipPath id="${id}bc"><path d="${JP.body}"/></clipPath>`;
  } else if (stripeType === 'hoops' && stripeColor) {
    defs += `<pattern id="${id}p" x="0" y="0" width="100" height="12" patternUnits="userSpaceOnUse"><rect width="100" height="6" fill="${body}"/><rect y="6" width="100" height="6" fill="${stripeColor}"/></pattern>`;
    bodyFill = `url(#${id}p)`;
    defs += `<clipPath id="${id}bc"><path d="${JP.body}"/></clipPath>`;
  }

  defs += `<linearGradient id="${id}sh" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="rgba(0,0,0,.22)"/>
    <stop offset="22%" stop-color="rgba(0,0,0,0)"/>
    <stop offset="78%" stop-color="rgba(0,0,0,0)"/>
    <stop offset="100%" stop-color="rgba(0,0,0,.16)"/>
  </linearGradient>
  <radialGradient id="${id}hi" cx="50%" cy="28%" r="38%">
    <stop offset="0%" stop-color="rgba(255,255,255,.18)"/>
    <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
  </radialGradient></defs>`;

  const collarStroke = isWhite ? 'rgba(80,80,80,.5)' : darken(body, 35);
  let collarEl = '';
  if (collar === 'v') {
    collarEl = `<path d="M38,14 L50,30 L62,14" fill="none" stroke="${collarStroke}" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (collar === 'round') {
    collarEl = `<path d="M38,14 Q50,25 62,14" fill="none" stroke="${collarStroke}" stroke-width="2"/>`;
  } else if (collar === 'polo') {
    collarEl = `<rect x="39" y="9" width="22" height="9" rx="3" fill="${sl}"/><rect x="39" y="9" width="22" height="9" rx="3" fill="none" stroke="${collarStroke}" stroke-width="1.2"/>`;
  }

  const outlineColor = (isWhite || isWhiteSl) ? 'rgba(120,120,120,.45)' : 'rgba(0,0,0,.32)';

  let h = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:${sz}px;height:${sz}px;display:block">${defs}`;

  if (stripeType) {
    h += `<path d="${JP.body}" fill="${body}"/>`;
    h += `<rect width="100" height="100" fill="${bodyFill}" clip-path="url(#${id}bc)"/>`;
  } else {
    h += `<path d="${JP.body}" fill="${bodyFill}"/>`;
  }

  h += `<path d="${JP.lsl}" fill="${sl}"/>`;
  h += `<path d="${JP.rsl}" fill="${sl}"/>`;
  h += `<line x1="33" y1="14" x2="24" y2="33" stroke="rgba(0,0,0,.18)" stroke-width=".9"/>`;
  h += `<line x1="67" y1="14" x2="76" y2="33" stroke="rgba(0,0,0,.18)" stroke-width=".9"/>`;
  h += `<path d="${JP.outline}" fill="url(#${id}sh)"/>`;
  h += `<path d="${JP.outline}" fill="url(#${id}hi)"/>`;
  h += `<path d="${JP.outline}" fill="none" stroke="${outlineColor}" stroke-width="1.6" stroke-linejoin="round"/>`;
  h += collarEl;

  if (num !== null) {
    const ns = String(num);
    const fs = ns.length > 2 ? 17 : 21;
    const nc = (isWhite || isWhiteSl) ? 'rgba(30,30,30,.9)' : 'rgba(255,255,255,.95)';
    h += `<text x="50" y="72" text-anchor="middle" dominant-baseline="middle" font-family="Inter,system-ui,sans-serif" font-size="${fs}" font-weight="800" fill="${nc}" letter-spacing="-1">${ns}</text>`;
  }

  h += `</svg>`;
  return h;
}
