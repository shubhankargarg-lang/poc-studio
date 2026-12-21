#!/usr/bin/env node
// Headless design audit - static scan for known AI-slop tells.
// Usage: node audit.mjs <srcDir> [--json]
// Exit code 1 when any ERROR is found. No dependencies.
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "src";
const asJson = process.argv.includes("--json");
const EXT = new Set([".css", ".scss", ".tsx", ".ts", ".jsx", ".js", ".html", ".mdx"]);
const SKIP = new Set(["node_modules", "dist", "build", ".git", ".vite", "coverage"]);

function walk(dir, out = []) {
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (EXT.has(path.extname(e.name))) out.push(p);
  }
  return out;
}

function hexToHsl(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  if (h.length !== 6) return null;
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min, s = l > .5 ? d / (2 - max - min) : d / (max + min);
  let hue = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: hue * 60, s, l };
}

// [level, id, regex, message]
const RULES = [
  ["ERROR", "weight", /font-weight\s*:\s*(600|700|800|900|bold|bolder)\b|fontWeight\s*:\s*["']?(600|700|800|900|bold)\b|\bfont-(semibold|bold|extrabold|black)\b/g,
    "Weight above 500. Use 400 for body and 500 max; hierarchy from size and colour."],
  ["ERROR", "sparkle", /\b(Sparkles?|WandSparkles|Wand2?|Stars|MagicWand)\b|✨|🪄/g,
    "Sparkle/wand icon. An AI action is a verb in a button, never a sparkle."],
  ["ERROR", "side-bar", /border-(left|right|top)\s*:\s*([2-9]|\d{2})px\s+solid|border-(left|right|top)-width\s*:\s*[2-9]px|\bborder-[lrt]-(2|4|8)\b|\bborder-[lrt]-\[\d+px\]|inset\s+[2-9]px\s+0\s+0\s+(?!0)|box-shadow\s*:\s*inset\s+[3-9]px|border(Left|Right|Top)(Width)?\s*:\s*['\"`]?[2-9]px/g,
    "Coloured bar/stripe/edge on an element. Banned everywhere - use a 6px dot or a solid fill."],
  ["ERROR", "violet-tw", /\b(bg|text|border|ring|from|to|via|fill|stroke|outline|decoration|accent)-(indigo|violet|purple|fuchsia)-\d{2,3}\b/g,
    "Indigo/violet/purple utility. Use the archetype accent."],
  ["ERROR", "gradient-text", /bg-clip-text|background-clip\s*:\s*text/g, "Gradient text."],
  ["ERROR", "filler", /\b(Lorem ipsum|Company [A-D]\b|Acme( Corp)?|John Doe|Jane Doe|Test User|Item \d+|Task \d+|foo@bar|example\.com)\b/gi,
    "Placeholder data. Seed believable records (references/data.md)."],
  ["WARN", "border-1px", /border(-(left|right|top|bottom))?\s*:\s*1px\s+solid|border-width\s*:\s*1px/g,
    "1px border. Every border is a 0.5px hairline (var(--hair))."],
  ["WARN", "tinted-pill", /\bbg-(\w+)-(50|100|200)\b[^"'`\n]{0,80}\btext-\1-(500|600|700|800|900)\b|\btext-(\w+)-(500|600|700|800)\b[^"'`\n]{0,80}\bbg-\4-(50|100|200)\b/g,
    "Pale tinted background with same-hue text (tinted pill/tag/state). Use dot + word or a solid fill."],
  ["WARN", "badge-ring", /\bring-1\b[^"'`\n]{0,60}\bbg-\w+-(50|100)\b|\bbg-\w+-(50|100)\b[^"'`\n]{0,60}\bring-(1|inset)\b/g,
    "Badge with tinted fill and coloured ring."],
  ["WARN", "gradient-bg", /bg-gradient-to-|background(-image)?\s*:\s*linear-gradient/g,
    "Gradient background. Flat surfaces only (skeleton shimmer excepted)."],
  ["WARN", "divider", /<(Separator|Divider|hr)\b|\bdivide-[xy]\b/g,
    "Divider. Never inside a card/modal/composer/popover - use padding. Only between sibling rows."],
  ["WARN", "default-badge", /<Badge\b/g, "Library Badge. Status is a 6px dot + word; tags are hairline tags."],
  ["WARN", "default-theme", /\b(bg|text|border)-(zinc|slate|gray)-\d{2,3}\b|--primary\s*:\s*222\.2 47\.4% 11\.2%/g,
    "Default UI-kit palette. Use the archetype tokens (var(--ink), var(--line) ...)."],
  ["WARN", "letter-mark", /className=["'][^"']*\b(rounded|rounded-md|rounded-lg)\b[^"']*\bbg-(primary|\w+-[56]00)\b[^"']*["'][^>]*>\s*[A-Z]{1,2}\s*</g,
    "Brand mark as a letter in an accent square. Draw a glyph."],
  ["WARN", "emoji", /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "Emoji in UI. Use a line icon or nothing."],
  ["WARN", "icon-chip", /\b(w|size)-(8|9|10)\b[^"'`\n]{0,60}\brounded(-lg|-md|-full)?\b[^"'`\n]{0,60}\bbg-\w+-(50|100)\b/g,
    "Icon inside a tinted square/circle (icon chip). Drop the chip."],
  ["WARN", "spinner-page", /animate-spin/g, "Spinner. Pages load with skeletons shaped like the content."],
];

const files = walk(path.resolve(root));
const findings = [];
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  const lines = src.split("\n");
  const lineOf = idx => src.slice(0, idx).split("\n").length;
  for (const [level, id, re, msg] of RULES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(src))) {
      const ln = lineOf(m.index);
      if (/audit-ignore/.test(lines[ln - 1] || "")) continue;
      findings.push({ level, id, file: path.relative(process.cwd(), f), line: ln, match: m[0].slice(0, 70), msg });
      if (m[0].length === 0) re.lastIndex++;
    }
  }
  // purple/indigo hex check on declared colours
  const hexRe = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
  let hm;
  while ((hm = hexRe.exec(src))) {
    const c = hexToHsl(hm[0]);
    if (!c) continue;
    const ln = lineOf(hm.index);
    if (/audit-ignore/.test(lines[ln - 1] || "")) continue;
    if (c.s > .28 && c.l > .2 && c.l < .85 && c.h >= 235 && c.h <= 300)
      findings.push({ level: "ERROR", id: "violet-hex", file: path.relative(process.cwd(), f), line: ln, match: hm[0], msg: "Indigo/violet/purple colour (hue 235-300). Not an accent here." });
    else if (c.s > .82 && c.l > .38 && c.l < .62)
      findings.push({ level: "WARN", id: "neon", file: path.relative(process.cwd(), f), line: ln, match: hm[0], msg: "Over-saturated colour. Accents are muted." });
  }
}

const errors = findings.filter(x => x.level === "ERROR");
if (asJson) console.log(JSON.stringify(findings, null, 2));
else {
  for (const x of findings) console.log(`${x.level.padEnd(5)} ${x.id.padEnd(14)} ${x.file}:${x.line}  ${x.match}\n      ${x.msg}`);
  console.log(`\n${files.length} files scanned - ${errors.length} errors, ${findings.length - errors.length} warnings.`);
  console.log(errors.length ? "Fix every ERROR, then look at the app (SKILL.md self-review)." : "No errors. Now look at the running app and do the self-review.");
}
process.exit(errors.length ? 1 : 0);
