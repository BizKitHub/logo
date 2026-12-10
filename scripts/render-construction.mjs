// Usage: node scripts/render-construction.mjs brand/construction
// Static port of docs/app/[locale]/logo/ConstructionDiagram.tsx + the A–F refinement grid.
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = process.argv[2]; mkdirSync(OUT, { recursive: true });
const BRAND = { brick: '#EC6C50', terracotta: '#C24E36', graphite: '#1D2125', sand: '#D8B98C', white: '#FFFFFF' };
const DEF = { gap: 56, axis: 45, stroke: 10, radius: 20, satelliteR: 5, coreR: 6.5 };
const r3 = (n) => Math.round(n * 1000) / 1000;
const polar = (r, deg) => { const a = (deg * Math.PI) / 180; return [r3(32 + r * Math.cos(a)), r3(32 - r * Math.sin(a))]; };
const geo = (p) => { const h = p.gap / 2; const [x1, y1] = polar(p.radius, p.axis - h); const [x2, y2] = polar(p.radius, p.axis + h); const [sx, sy] = polar(p.radius, p.axis);
  return { ring: `M${x1} ${y1}A${p.radius} ${p.radius} 0 1 1 ${x2} ${y2}`, sat: { cx: sx, cy: sy, r: p.satelliteR }, core: { cx: 32, cy: 32, r: p.coreR } }; };
const THEMES = {
  light: { bg: '#FFFFFF', ink: '#171717', ring: BRAND.brick, sat: BRAND.terracotta, core: BRAND.graphite, blue: '#2F6FEB', muted: '#525252', frame: '#E5E5E5', pick: BRAND.brick },
  dark: { bg: '#1D2125', ink: '#F5F5F5', ring: BRAND.brick, sat: BRAND.sand, core: BRAND.white, blue: '#6E9CF5', muted: '#A3A3A3', frame: '#404040', pick: BRAND.brick },
};
const HEAD = '<!-- Generated from docs.bizkithub.com/en/logo (ConstructionDiagram). Edit the docs source, then regenerate. -->';

function construction(t) {
  const g = geo(DEF); const A = polar(29, 17), B = polar(29, 73), X = polar(29, 45); const thin = 0.09;
  const MARK = [[17.86, 46.14], [32, 52], [53.6, 10.4], [46.14, 17.86], [32, 32], [21.25, 32], [7, 7]];
  let s = `${HEAD}\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 74 74" width="720" height="720" role="img" aria-label="Construction drawing of the BizKitHub symbol on a 64 by 64 unit grid with numbered callouts">`;
  s += `<rect x="-5" y="-5" width="74" height="74" rx="2" fill="${t.bg}"/>`;
  for (let i = 0; i <= 64; i++) { const maj = i % 8 === 0; s += `<g stroke="${t.ink}" stroke-opacity="${maj ? 0.16 : 0.06}" stroke-width="${maj ? 0.08 : 0.05}"><line x1="${i}" y1="0" x2="${i}" y2="64"/><line x1="0" y1="${i}" x2="64" y2="${i}"/></g>`; }
  for (const n of [0, 8, 16, 24, 32, 40, 48, 56, 64]) s += `<g fill="${t.ink}" fill-opacity="0.5" font-size="1.4" font-family="ui-monospace, SFMono-Regular, Menlo, monospace"><text x="${n}" y="66.4" text-anchor="middle">${n}</text><text x="-1.2" y="${n + 0.5}" text-anchor="end">${n}</text></g>`;
  s += `<path d="${g.ring}" stroke="${t.ring}" stroke-width="10" fill="none"/><circle cx="${g.sat.cx}" cy="${g.sat.cy}" r="5" fill="${t.sat}"/><circle cx="32" cy="32" r="6.5" fill="${t.core}"/>`;
  s += `<g fill="none" stroke="${t.blue}"><rect x="7" y="7" width="50" height="50" stroke-width="${thin}" stroke-dasharray="0.5 0.33" stroke="${t.ink}" stroke-opacity="0.55"/>`;
  s += `<line x1="0" y1="32" x2="64" y2="32" stroke-width="${thin}" stroke-dasharray="0.33 0.33"/><line x1="32" y1="0" x2="32" y2="64" stroke-width="${thin}" stroke-dasharray="0.33 0.33"/>`;
  s += `<circle cx="32" cy="32" r="25" stroke-width="${thin}" stroke-dasharray="0.42 0.33"/><circle cx="32" cy="32" r="20" stroke-width="0.13"/><circle cx="32" cy="32" r="15" stroke-width="${thin}" stroke-dasharray="0.42 0.33"/><circle cx="32" cy="32" r="6.5" stroke-width="${thin}"/>`;
  s += `<circle cx="${g.sat.cx}" cy="${g.sat.cy}" r="5" stroke-width="${thin}"/>`;
  s += `<line x1="32" y1="32" x2="${A[0]}" y2="${A[1]}" stroke-width="${thin}"/><line x1="32" y1="32" x2="${B[0]}" y2="${B[1]}" stroke-width="${thin}"/><line x1="32" y1="32" x2="${X[0]}" y2="${X[1]}" stroke-width="${thin}" stroke-dasharray="0.25 0.25"/>`;
  s += `<path d="M${B[0]} ${B[1]}A29 29 0 0 1 ${A[0]} ${A[1]}" stroke-width="0.17"/></g>`;
  MARK.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="1.3" fill="#FFFFFF" stroke="${t.blue}" stroke-width="0.17"/><text x="${x}" y="${y + 0.45}" text-anchor="middle" font-size="1.25" font-weight="700" fill="#2F6FEB" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif">${i + 1}</text>`; });
  return s + '</svg>\n';
}

function mark(p, c, x, y, size) {
  const g = geo(p); const k = size / 64;
  return `<g transform="translate(${x} ${y}) scale(${r3(k)})"><path d="${g.ring}" stroke="${c.ring}" stroke-width="${p.stroke}" fill="none"${p.roundCaps ? ' stroke-linecap="round"' : ''}/><circle cx="${g.sat.cx}" cy="${g.sat.cy}" r="${p.satelliteR}" fill="${c.sat}"/><circle cx="32" cy="32" r="${p.coreR}" fill="${c.core}"/></g>`;
}
function refinements(t) {
  const P = { ring: t.ring, sat: t.sat, core: t.core };
  const R = [
    ['A', 'Recommended', DEF], ['B', 'More air', { ...DEF, gap: 70 }], ['C', 'Light satellite', { ...DEF, satelliteR: 3.5 }],
    ['D', 'Round ends', { ...DEF, roundCaps: true }], ['E', "Satellite at 12 o'clock", { ...DEF, axis: 90 }], ['F', t.bg === '#FFFFFF' ? 'Graphite satellite' : 'Satellite in core colour', DEF, { ...P, sat: t.core }],
  ];
  const W = 240, H = 170, gap = 16, cols = 3; const w = cols * W + (cols + 1) * gap, h = 2 * H + 3 * gap;
  let s = `${HEAD}\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Six refinements A to F of the Orbit Satelit mark; A was chosen">`;
  s += `<rect width="${w}" height="${h}" rx="12" fill="${t.bg}"/>`;
  R.forEach(([key, label, p, c], i) => {
    const x = gap + (i % cols) * (W + gap), y = gap + Math.floor(i / cols) * (H + gap); const chosen = key === 'A';
    s += `<rect x="${x + 0.5}" y="${y + 0.5}" width="${W - 1}" height="${H - 1}" rx="10" fill="none" stroke="${chosen ? t.pick : t.frame}" stroke-width="${chosen ? 2 : 1}"/>`;
    s += mark(p, c ?? P, x + 20, y + 18, 88) + mark(p, c ?? P, x + 120, y + 80, 24);
    s += `<text x="${x + 20}" y="${y + 138}" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="15" font-weight="600" fill="${t.ink}">${key} · ${label.replace("'", '&#8217;')}</text>`;
    if (chosen) s += `<text x="${x + W - 16}" y="${y + 30}" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="600" fill="${t.pick}">CHOSEN</text>`;
  });
  return s + '</svg>\n';
}
for (const [name, t] of Object.entries(THEMES)) {
  writeFileSync(`${OUT}/construction-${name}.svg`, construction(t));
  writeFileSync(`${OUT}/refinements-${name}.svg`, refinements(t));
}
