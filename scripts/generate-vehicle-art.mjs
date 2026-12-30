// Generates the original flat side-view illustrations in public/vehicles.
// Run: node scripts/generate-vehicle-art.mjs
// They stand in for photography: no licences to track, and no risk of
// showing a photo that doesn't match the vehicle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "..", "public", "vehicles");
mkdirSync(OUT, { recursive: true });

export const colours = {
  indigo: "#3730A3",
  teal: "#0F9F8F",
  silver: "#C9CED9",
  red: "#C2412D",
  charcoal: "#3B4058",
  sand: "#D8C3A0",
};

const INK = "#1B1F3B";
const GLASS = "#BFD3EE";

const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="338" rx="${rx}" ry="9" fill="${INK}" opacity="0.12"/>`;
const wheel = (cx, cy, r) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${INK}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.55)}" fill="#DCE1EE"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.18)}" fill="${INK}"/>`;

const cars = {
  hatchback: { x0: 130, x1: 520, belt: 215, roof: 140, rearBase: 152, rearRoof: 188, frontRoof: 338, windBase: 404, wheels: [208, 448], r: 40 },
  sedan: { x0: 90, x1: 560, belt: 215, roof: 146, rearBase: 172, rearRoof: 242, frontRoof: 380, windBase: 446, wheels: [186, 466], r: 40 },
  "compact-suv": { x0: 115, x1: 540, belt: 205, roof: 122, rearBase: 137, rearRoof: 162, frontRoof: 378, windBase: 430, wheels: [202, 456], r: 44 },
  suv: { x0: 95, x1: 560, belt: 200, roof: 110, rearBase: 117, rearRoof: 132, frontRoof: 396, windBase: 440, wheels: [190, 470], r: 46 },
  muv: { x0: 90, x1: 560, belt: 210, roof: 118, rearBase: 112, rearRoof: 128, frontRoof: 372, windBase: 446, wheels: [186, 470], r: 42 },
};

function car(p, colour) {
  const ground = 292;
  const body = [
    `M${p.x0} ${ground - 12}`,
    `L${p.x0} ${p.belt + 12}`,
    `Q${p.x0} ${p.belt} ${p.x0 + 20} ${p.belt}`,
    `L${p.rearBase} ${p.belt}`,
    `L${p.rearRoof} ${p.roof}`,
    `L${p.frontRoof} ${p.roof}`,
    `L${p.windBase} ${p.belt}`,
    `L${p.x1 - 34} ${p.belt + 8}`,
    `Q${p.x1} ${p.belt + 14} ${p.x1} ${p.belt + 44}`,
    `L${p.x1} ${ground - 12}`,
    `Q${p.x1} ${ground} ${p.x1 - 12} ${ground}`,
    `L${p.x0 + 12} ${ground}`,
    `Q${p.x0} ${ground} ${p.x0} ${ground - 12}Z`,
  ].join(" ");
  const glass = `M${p.rearBase + 16} ${p.belt - 5} L${p.rearRoof + 9} ${p.roof + 11} L${p.frontRoof - 6} ${p.roof + 11} L${p.windBase - 16} ${p.belt - 5}Z`;
  const pillar = Math.round((p.rearRoof + p.frontRoof) / 2 + 10);
  const mid = (p.x0 + p.x1) / 2;
  return [
    shadow(mid, (p.x1 - p.x0) / 2),
    `<path d="${body}" fill="${colour}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    `<path d="${glass}" fill="${GLASS}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    `<rect x="${pillar - 5}" y="${p.roof + 8}" width="10" height="${p.belt - p.roof - 10}" fill="${colour}" stroke="${INK}" stroke-width="2"/>`,
    `<line x1="${p.x0 + 24}" y1="${p.belt + 34}" x2="${p.x1 - 24}" y2="${p.belt + 34}" stroke="${INK}" stroke-width="2" opacity="0.35"/>`,
    `<rect x="${p.x1 - 26}" y="${p.belt + 22}" width="20" height="10" rx="4" fill="#FCE9A8" stroke="${INK}" stroke-width="2"/>`,
    `<rect x="${p.x0 + 4}" y="${p.belt + 20}" width="12" height="12" rx="3" fill="#E0553D" stroke="${INK}" stroke-width="2"/>`,
    wheel(p.wheels[0], ground, p.r),
    wheel(p.wheels[1], ground, p.r),
  ].join("");
}

function scooter(colour) {
  return [
    shadow(325, 190),
    wheel(205, 298, 40),
    wheel(452, 298, 40),
    `<path d="M150 286 C148 222 188 196 248 196 L342 196 Q354 196 356 210 L362 262 L398 262 Q408 206 420 156 L436 146 L452 150 L440 272 Q436 292 418 292 L166 292 Q150 292 150 286Z" fill="${colour}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    `<rect x="222" y="174" width="128" height="24" rx="12" fill="${INK}"/>`,
    `<path d="M430 148 L472 122" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`,
    `<circle cx="452" cy="170" r="11" fill="#FCE9A8" stroke="${INK}" stroke-width="2"/>`,
    `<rect x="150" y="226" width="14" height="10" rx="3" fill="#E0553D" stroke="${INK}" stroke-width="2"/>`,
  ].join("");
}

const motorcycles = {
  commuter: { tank: "M262 214 Q270 186 312 184 L372 188 Q388 192 386 214Z", seat: "M196 210 Q200 200 214 200 L272 200 Q282 202 280 214Z", bar: [418, 150, 452, 136], fairing: null, light: [440, 176] },
  sport: { tank: "M262 214 Q262 176 318 170 L382 178 Q396 186 392 214Z", seat: "M184 196 Q190 186 206 188 L270 200 Q280 204 276 214Z", bar: [414, 168, 440, 166], fairing: "M392 214 L404 160 Q420 140 452 152 L470 200 Q462 214 440 222Z", light: [458, 186] },
  cruiser: { tank: "M270 222 Q276 192 318 188 L376 192 Q392 198 388 222Z", seat: "M176 228 Q182 212 204 212 L276 216 Q284 220 280 232Z", bar: [410, 140, 440, 118], fairing: null, light: [444, 178] },
  adventure: { tank: "M256 206 Q262 170 318 164 L384 170 Q400 178 396 206Z", seat: "M184 196 Q190 184 208 184 L262 188 Q272 192 268 204Z", bar: [418, 132, 452, 120], fairing: "M404 206 L412 134 L436 120 L444 128 L432 206Z", light: [446, 166] },
};

function motorcycle(m, colour, type) {
  const r = type === "cruiser" ? 52 : 56;
  return [
    shadow(320, 200),
    wheel(178, 292, r),
    wheel(462, 292, r),
    // swingarm, frame and fork
    `<path d="M178 292 L292 270" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M300 214 L404 182 L462 292" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
    `<rect x="268" y="224" width="96" height="62" rx="12" fill="#5A6180" stroke="${INK}" stroke-width="3"/>`,
    `<path d="M300 280 Q330 300 380 296" stroke="#8A91AD" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    `<path d="${m.tank}" fill="${colour}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
    `<path d="${m.seat}" fill="${INK}"/>`,
    m.fairing ? `<path d="${m.fairing}" fill="${colour}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` : "",
    `<path d="M${m.bar[0]} ${m.bar[1]} L${m.bar[2]} ${m.bar[3]}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`,
    `<circle cx="${m.light[0]}" cy="${m.light[1]}" r="12" fill="#FCE9A8" stroke="${INK}" stroke-width="2"/>`,
    `<path d="M146 ${type === "cruiser" ? 240 : 228} Q166 216 196 222" stroke="${colour}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  ].join("");
}

const svg = (inner, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" role="img"><title>${title}</title>${inner}</svg>\n`;

let count = 0;
for (const [name, colour] of Object.entries(colours)) {
  for (const [category, params] of Object.entries(cars)) {
    writeFileSync(join(OUT, `${category}-${name}.svg`), svg(car(params, colour), `${category} illustration, ${name}`));
    count++;
  }
  writeFileSync(join(OUT, `scooter-${name}.svg`), svg(scooter(colour), `scooter illustration, ${name}`));
  count++;
  for (const [category, params] of Object.entries(motorcycles)) {
    writeFileSync(join(OUT, `${category}-${name}.svg`), svg(motorcycle(params, colour, category), `${category} illustration, ${name}`));
    count++;
  }
}
console.log(`Wrote ${count} illustrations to ${OUT}`);
