// Usage: node scripts/render-kit.mjs brand/kit
// Static + SMIL-animated renders of Kit. Geometry is a 1:1 port of
// admin/src/components/Kit/Kit.tsx (== frontend/components/kit/Kit.tsx).
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = process.argv[2]; mkdirSync(OUT + '/poses', { recursive: true }); mkdirSync(OUT + '/animated', { recursive: true });
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sg = (m, a, b) => cl((m - a) / (b - a));
const ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const ob = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const lp = (a, b, t) => a + (b - a) * t;
const P = (r, g) => [32 + r * Math.cos((g * Math.PI) / 180), 32 + r * Math.sin((g * Math.PI) / 180)];
const f2 = (v) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace(/\.?0+$/, '');
function morph(m) {
  const r1 = ez(sg(m, 0, 0.42)); const p = P(20, -45 - 45 * r1); let bx = p[0], by = p[1];
  const r2 = sg(m, 0.34, 0.74);
  if (r2 > 0) { const u = cl(ob(r2), 0, 1.08); const c = [37, 16], e = [38.5, 33];
    bx = (1 - u) ** 2 * p[0] + 2 * (1 - u) * u * c[0] + u * u * e[0]; by = (1 - u) ** 2 * p[1] + 2 * (1 - u) * u * c[1] + u * u * e[1]; }
  const es = ez(sg(m, 0.4, 0.78)), bs = ez(sg(m, 0.42, 0.8)), r3 = ez(sg(m, 0.3, 0.72));
  return { rot: -45 * r1, a: { x: lp(32, 25.5, r3), y: lp(32, 33, r3), w: lp(13, 7.5, es), h: lp(13, 11, es) },
    b: { x: bx, y: by, w: lp(10, 7.5, bs), h: lp(10, 11, bs) }, ant: m > 0.66 ? ob(sg(m, 0.66, 0.92)) : 0 };
}
const CORAL = '#EC6C50';
const TONES = { light: { a: '#1D2125', b: '#C24F37' }, dark: { a: '#FFFFFF', b: '#D8B98C' } };
// s = { m, look:[x,y], happy, sad, sq, bA, bB, pulse }
function attrs(s) {
  const p = morph(s.m), e = cl((s.m - 0.8) / 0.2), L = s.look ?? [0, 0];
  const ty = 17 - 13 * p.ant;
  const o = { face: `${f2(L[0] * 0.3 * e)} 0`, rot: `${f2(p.rot)} 32 32`, stem: `M32 17V${f2(ty)}`, stemO: p.ant > 0.02 ? 1 : 0,
    tipCy: f2(ty), tipR: f2(3.4 * cl(p.ant * 1.4) * (s.pulse ?? 1)) };
  const eye = (k, box, bl) => {
    const h = Math.max(1.4, box.h * (1 - 0.72 * (s.happy ?? 0) * e) * (1 - 0.88 * bl * e) * (1 - 0.42 * (s.sad ?? 0) * e) * (1 - 0.45 * (s.sq ?? 0) * e));
    const cx = box.x + L[0] * e, cy = box.y + L[1] * e + 1.4 * (s.sad ?? 0) * e;
    Object.assign(o, { [k + 'x']: f2(cx - box.w / 2), [k + 'y']: f2(cy - h / 2), [k + 'w']: f2(box.w), [k + 'h']: f2(h), [k + 'rx']: f2(Math.min(box.w, h) / 2),
      [k + 'o']: f2(1 - (s.happy ?? 0) * e), [k + 'hd']: `M${f2(cx - 3.6)} ${f2(cy + 1.6)}Q${f2(cx)} ${f2(cy - 4.2)} ${f2(cx + 3.6)} ${f2(cy + 1.6)}`, [k + 'ho']: f2((s.happy ?? 0) * e) });
  };
  eye('a', p.a, s.bA ?? 0); eye('b', p.b, s.bB ?? 0);
  return o;
}
const HEAD = (src) => `<!-- Kit, the BizKitHub AI agent. ${src} Rendered from Kit.tsx (admin + frontend); see brand/kit/README.md. -->\n`;
function svg(tone, s, { label = 'Kit, the BizKitHub AI agent', bg, anim } = {}) {
  const c = TONES[tone], o = attrs(s);
  const A = (key, attr) => (anim ? anim(key, attr) : '');
  const bgEl = bg ? `<circle cx="32" cy="30" r="36" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -6 72 72" width="256" height="256" role="img" aria-label="${label}">${bgEl}`
    + `<g transform="translate(${o.face})">${A('face', 'transform')}`
    + `<path d="${o.stem}" fill="none" stroke="${CORAL}" stroke-width="3.2" stroke-linecap="round" opacity="${o.stemO}">${A('stem', 'd')}${A('stemO', 'opacity')}</path>`
    + `<circle cx="32" cy="${o.tipCy}" r="${o.tipR}" fill="${CORAL}">${A('tipCy', 'cy')}${A('tipR', 'r')}</circle>`
    + `<path d="M51.13 26.15A20 20 0 1 1 37.85 12.87" fill="none" stroke="${CORAL}" stroke-width="10" transform="rotate(${o.rot})">${A('rot', 'transform')}</path>`
    + ['a', 'b'].map((k) => `<rect x="${o[k + 'x']}" y="${o[k + 'y']}" width="${o[k + 'w']}" height="${o[k + 'h']}" rx="${o[k + 'rx']}" fill="${c[k]}" opacity="${o[k + 'o']}">`
      + ['x', 'y', 'w', 'h', 'rx', 'o'].map((q) => A(k + q, { x: 'x', y: 'y', w: 'width', h: 'height', rx: 'rx', o: 'opacity' }[q])).join('') + '</rect>'
      + `<path d="${o[k + 'hd']}" fill="none" stroke="${c[k]}" stroke-width="3.2" stroke-linecap="round" opacity="${o[k + 'ho']}">${A(k + 'hd', 'd')}${A(k + 'ho', 'opacity')}</path>`).join('')
    + `</g></svg>\n`;
}
const POSES = {
  awake: [{}, 'Awake (default)'],
  logo: [{ m: 0 }, 'Asleep: the logo mark'],
  happy: [{ happy: 1 }, 'Happy squint'],
  wink: [{ bB: 1 }, 'Wink'],
  thinking: [{ look: [-1.3, -1.2], pulse: 1.32 }, 'Thinking'],
  answering: [{ look: [0.5, 0.8], pulse: 1.32 }, 'Answering'],
  searching: [{ sq: 1 }, 'Searching (squint)'],
  error: [{ look: [0, 0.9], sad: 1 }, 'Error'],
};
for (const tone of ['light', 'dark']) {
  for (const [k, [s, label]] of Object.entries(POSES)) writeFileSync(`${OUT}/poses/kit-${k}-${tone}.svg`, HEAD(label + ', ' + tone + ' surface.') + svg(tone, { m: 1, ...s }, { label: 'Kit: ' + label.toLowerCase() }));
  writeFileSync(`${OUT}/kit-${tone}.svg`, HEAD('Default awake pose, ' + tone + ' surface.') + svg(tone, { m: 1 }));
  writeFileSync(`${OUT}/kit-avatar-${tone}.svg`, HEAD('Round avatar, ' + tone + '.') + svg(tone, { m: 1 }, { bg: tone === 'light' ? '#FBEEEB' : '#1D2125' }));
}
// Morph storyboard
for (const tone of ['light', 'dark']) {
  const steps = [0, 0.25, 0.5, 0.75, 1]; const c = TONES[tone];
  const ink = tone === 'light' ? '#525252' : '#A3A3A3';
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${steps.length * 150} 190" width="${steps.length * 150}" height="190" role="img" aria-label="Kit waking up from the logo mark into a face, in five steps">`;
  steps.forEach((m, i) => {
    const inner = svg(tone, { m }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\n$/, '');
    s += `<svg x="${i * 150 + 15}" y="10" width="120" height="120" viewBox="-4 -6 72 72">${inner}</svg>`;
    s += `<text x="${i * 150 + 75}" y="160" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" fill="${ink}">${m * 100} %</text>`;
    if (i < steps.length - 1) s += `<path d="M${i * 150 + 138} 70h10m-4-4 4 4-4 4" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  writeFileSync(`${OUT}/kit-wake-storyboard-${tone}.svg`, HEAD('Wake-up storyboard, ' + tone + '.') + s + '</svg>\n');
}
// Animations (SMIL, sampled at FPS)
const FPS = 25;
function animate(tone, dur, stateAt, label, src) {
  const n = Math.round(dur * FPS); const frames = Array.from({ length: n + 1 }, (_, i) => attrs(stateAt(i / FPS)));
  const anim = (key, attr) => {
    const vals = frames.map((f) => f[key]); if (vals.every((v) => v === vals[0])) return '';
    if (attr === 'transform') return `<animateTransform attributeName="transform" type="${key === 'face' ? 'translate' : 'rotate'}" dur="${dur}s" repeatCount="indefinite" values="${vals.join(';')}"/>`;
    return `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite"${key.endsWith('O') || key === 'stemO' ? ' calcMode="discrete"' : ''} values="${vals.join(';')}"/>`;
  };
  return HEAD(src) + svg(tone, stateAt(0), { label, anim });
}
const blink = (t, t0, d) => (t >= t0 && t <= t0 + d ? Math.sin(Math.PI * ((t - t0) / d)) : 0);
const ramp = (t, a, b, d = 0.3) => cl((t - a) / d) - cl((t - b) / d);
// Wake: asleep 0.6 s → wake 1.6 s → wink → smile → blink → fall asleep → loop (9 s)
const wakeAt = (t) => {
  const m = t < 0.6 ? 0 : t < 2.2 ? (t - 0.6) / 1.6 : t < 7.6 ? 1 : t < 8.6 ? 1 - ez((t - 7.6) / 1.0) : 0;
  return { m, bB: blink(t, 3.0, 0.34), bA: blink(t, 6.4, 0.17), happy: ramp(t, 4.0, 5.3) };
};
// Working: look up + antenna pulse, squint search, answer looking down, smile (6 s)
const workAt = (t) => {
  const thinking = t < 2.4, searching = t >= 2.4 && t < 3.6, answering = t >= 3.6 && t < 5.0;
  const tgt = thinking ? [-1.3, -1.2] : answering ? [0.5, 0.8] : [0, 0];
  const pulse = thinking || answering ? 1 + 0.32 * Math.sin(t * Math.PI * 3.2) : 1;
  return { m: 1, look: tgt, pulse, sq: ramp(t, 2.4, 3.6, 0.2), happy: ramp(t, 5.0, 5.8, 0.2), bA: blink(t, 1.2, 0.17), bB: blink(t, 1.2, 0.17) };
};
// smooth look transitions: low-pass the target like the engine (tau 0.12 s)
function smooth(fn, dur) { const out = []; let c = null; for (let i = 0; i <= dur * FPS; i++) { const s = fn(i / FPS); const L = s.look ?? [0, 0];
  if (!c) c = [...L]; const k = 1 - Math.exp(-(1 / FPS) / 0.12); c = [c[0] + (L[0] - c[0]) * k, c[1] + (L[1] - c[1]) * k]; out.push({ ...s, look: [...c] }); }
  return (t) => out[Math.min(out.length - 1, Math.round(t * FPS))]; }
const workS = smooth(workAt, 6);
for (const tone of ['light', 'dark']) {
  writeFileSync(`${OUT}/animated/kit-wake-${tone}.svg`, animate(tone, 9, wakeAt, 'Kit waking up from the BizKitHub logo', 'Animated wake-up loop, ' + tone + '.'));
  writeFileSync(`${OUT}/animated/kit-working-${tone}.svg`, animate(tone, 6, workS, 'Kit thinking, searching, answering and smiling', 'Animated working loop, ' + tone + '.'));
}
