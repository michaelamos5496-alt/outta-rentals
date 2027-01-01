/**
 * Builds the New Year logo, favicon and iOS icon by drawing a gold party hat
 * (and firework bursts on the logo) over the regular brand PNGs.
 * Run from the project root: node scripts/build-new-year-brand.mjs
 */
import sharp from "sharp";

const GOLD = "#e0a526";
const DARK = "#1c1c1c";

/** Party hat, drawn with the middle of its brim at 0,0 and ~150 wide. */
function hat({ x, y, scale, rotate, outline }) {
  return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})"
      stroke="${outline}" stroke-width="6" stroke-linejoin="round">
    <clipPath id="cone"><path d="M0 -170L70 0Q0 24 -70 0Z"/></clipPath>
    <path d="M0 -170L70 0Q0 24 -70 0Z" fill="${GOLD}"/>
    <g clip-path="url(#cone)" stroke="none" fill="#fff">
      <path d="M-80 -18L80 -68V-42L-80 10Z"/>
      <path d="M-80 -74L80 -124V-100L-80 -48Z"/>
    </g>
    <path d="M0 -170L70 0Q0 24 -70 0Z" fill="none"/>
    <circle cx="0" cy="-174" r="21" fill="#fff"/>
  </g>`;
}

function burst(x, y, r, color) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const at = (d) => `${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}`;
    return `M${at(r * 0.38)}L${at(i % 2 ? r * 0.75 : r)}`;
  }).join("");
  return `<path d="${rays}" stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
}

const svg = (w, h, body) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

// Same 990×475 frame as the Christmas logo, so the navbar sizing matches.
const base = await sharp("public/brand/outta-logo.png").resize({ width: 990 }).toBuffer();
await sharp({ create: { width: 990, height: 475, channels: 4, background: transparent } })
  .composite([
    { input: base, left: 0, top: 104 },
    {
      input: svg(
        990,
        475,
        hat({ x: 606, y: 122, scale: 0.6, rotate: -14, outline: DARK }) +
          burst(110, 72, 36, GOLD) +
          burst(330, 58, 44, "#16a81a") +
          burst(885, 60, 44, GOLD)
      ),
    },
  ])
  .png()
  .toFile("public/brand/outta-logo-new-year.png");

// Crop to the camera itself so there is room for the hat above it.
const camera = await sharp("public/brand/outta-favicon.png")
  .extract({ left: 60, top: 95, width: 405, height: 320 })
  .resize({ width: 440 })
  .toBuffer();
const { height } = await sharp(camera).metadata();
const favicon = await sharp({ create: { width: 512, height: 512, channels: 4, background: transparent } })
  .composite([
    { input: camera, left: 50, top: 500 - height },
    { input: svg(512, 512, hat({ x: 112, y: 172, scale: 0.8, rotate: -14, outline: "#a87512" })) },
  ])
  .png()
  .toBuffer();
await sharp(favicon).toFile("public/brand/outta-favicon-new-year.png");

// iOS has no transparency on home-screen icons — white tile with a margin.
await sharp(await sharp(favicon).resize(148, 148).toBuffer())
  .extend({ top: 16, bottom: 16, left: 16, right: 16, background: "#fff" })
  .flatten({ background: "#fff" })
  .png()
  .toFile("public/brand/outta-apple-touch-new-year.png");
