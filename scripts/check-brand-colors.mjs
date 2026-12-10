#!/usr/bin/env node
// Usage: node logo/scripts/check-brand-colors.mjs [workspace-root] [--list]
//   (default output groups by colour; --list prints one line per hit)
//
// Flags near-miss brand colours: any 6-digit hex in tracked source files that
// is close to a BizKitHub brand colour (colors/bkh-colors.json) but not equal
// to one. Such values are typos or local "almost brick" shades, which is how
// the palette drifted before. Exact palette values always pass. Deliberate
// non-brand colours that happen to sit nearby (status reds, third-party
// logos, colour pickers) are listed with a reason in colors/check-exceptions.json.
// Exit 1 when anything is flagged.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const palette = JSON.parse(readFileSync(join(here, '../colors/bkh-colors.json'), 'utf8'));
const exceptions = JSON.parse(readFileSync(join(here, '../colors/check-exceptions.json'), 'utf8'));
const root = resolve(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : join(here, '../..'));

const REPOS = ['frontend', 'admin', 'docs', 'support', 'status-page', 'cdn', 'pdf', 'proxy', 'core', 'backup-web', 'xhp', 'logo'];
const EXT = /\.(tsx?|mjs|jsx?|css|svg|json|html|hbs|mjml|md)$/i;
const SKIP = /(^|\/)(node_modules|\.next|dist|out|coverage|legacy|__fixtures__)\//;

// The warm brand family is checked; graphite/night/white are neutrals and too
// close to ordinary UI greys to police by distance.
const CHECKED = ['brick', 'terracotta', 'sand', 'brickLight', 'terracottaDeep', 'blush'];
const all = { ...palette.logo, ...palette.supporting };
const allowed = new Set(Object.values(all).map((c) => c.hex.toUpperCase()));
const targets = CHECKED.map((k) => [k, all[k].hex.toUpperCase()]);
// Euclidean RGB distance that still counts as "meant to be this colour". The
// pale tint and sand get tight limits: pale pinks/creams around them are
// legitimately used for status backgrounds (red-50, orange-50, …).
const MAX = { brick: 24, terracotta: 24, terracottaDeep: 24, brickLight: 24, sand: 12, blush: 4 };

const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
// Only warm, visibly coloured values can be "almost brand": neutrals and greys never are.
const warm = (h) => {
  const [r, g, b] = rgb(h);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), c = max - min;
  if (c < 10 || max !== r) return false;
  const hue = (60 * ((g - b) / c) + 360) % 360;
  return hue <= 45;
};
const dist = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
const exHex = new Map(Object.entries(exceptions.hex ?? {}).map(([h, why]) => [h.toUpperCase().replace('#', ''), why]));
const exPath = (exceptions.paths ?? []).map((p) => new RegExp(p.pattern));

const listAll = process.argv.includes('--list');
let flagged = 0;
const summary = new Map();
for (const repo of REPOS) {
  const dir = join(root, repo);
  if (!existsSync(join(dir, '.git'))) continue;
  const files = execFileSync('git', ['-C', dir, 'ls-files'], { encoding: 'utf8' }).split('\n').filter((f) => EXT.test(f) && !SKIP.test(f));
  for (const file of files) {
    const rel = `${repo}/${file}`;
    if (exPath.some((re) => re.test(rel))) continue;
    let text;
    try { text = readFileSync(join(dir, file), 'utf8'); } catch { continue; }
    const lines = text.split('\n');
    lines.forEach((line, i) => {
      for (const m of line.matchAll(/#([0-9a-fA-F]{6})(?![0-9a-fA-F])/g)) {
        const hex = m[1].toUpperCase();
        if (allowed.has(`#${hex}`) || exHex.has(hex) || !warm(hex)) continue;
        const hit = targets.map(([n, t]) => [n, t.slice(1), dist(hex, t.slice(1))]).filter(([n, , d]) => d <= MAX[n]).sort((a, b) => a[2] - b[2])[0];
        if (hit) {
          const [name, target, d] = hit;
          flagged++;
          if (listAll) console.log(`${rel}:${i + 1}  #${hex} -> ${name} #${target} (distance ${d.toFixed(1)})`);
          const key = `#${hex} -> ${name} #${target} (distance ${d.toFixed(1)})`;
          if (!summary.has(key)) summary.set(key, new Set());
          summary.get(key).add(`${rel}:${i + 1}`);
        }
      }
    });
  }
}
if (!listAll) for (const [key, where] of summary) console.log(`${key}\n    ${[...where].join('\n    ')}`);
console.log(flagged ? `\n${flagged} near-miss brand colour(s). Use the palette value or add a reasoned exception.` : 'OK: no near-miss brand colours.');
process.exit(flagged ? 1 : 0);
