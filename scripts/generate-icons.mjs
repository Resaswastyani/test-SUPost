// Generates the app icons from one SVG design: the browser-tab favicon, the
// iOS home-screen icon and the Android (web manifest) icons.
//
//   npm run icons
//
// Home-screen icons are full-bleed squares with no transparency: iOS and
// Android launchers round or mask the corners themselves.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const GREEN = "#74b843";
const CREAM = "#fbf3e4";
const INK = "#121212";
const RED = "#e5322d";

/**
 * The icon: a cream tic-tac-toe grid on the Classic green, with X, O, X on
 * the diagonal. `scale` shrinks the artwork so it stays inside the safe zone
 * of Android's maskable icons; `radius` rounds the corners (favicon only).
 */
function iconSvg({ scale = 1, radius = 0 } = {}) {
  const a = 96; // grid starts here and ends at 512 - a
  const step = (512 - 2 * a) / 3;
  const line1 = a + step;
  const line2 = a + 2 * step;
  const centre = (i) => a + step * i + step / 2;
  const x = (cx, cy) => {
    const r = 32;
    return `<path d="M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>`;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="light" cx="50%" cy="40%" r="65%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="${radius}" fill="${GREEN}"/>
  <rect width="512" height="512" rx="${radius}" fill="url(#light)"/>
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
    <g stroke="${CREAM}" stroke-width="20" stroke-linecap="round">
      <path d="M${line1} ${a}V${512 - a}M${line2} ${a}V${512 - a}M${a} ${line1}H${512 - a}M${a} ${line2}H${512 - a}"/>
    </g>
    ${x(centre(0), centre(0))}
    <circle cx="${centre(1)}" cy="${centre(1)}" r="34" fill="none" stroke="${RED}" stroke-width="26"/>
    ${x(centre(2), centre(2))}
  </g>
</svg>`;
}

async function png(file, size, options) {
  const svg = iconSvg(options);
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  const image = new ImageResponse(h("img", { src, width: size, height: size }), {
    width: size,
    height: size,
  });
  const out = join(root, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(await image.arrayBuffer()));
  console.log(`  ${file} (${size}×${size})`);
}

console.log("Generating icons:");
writeFileSync(join(root, "src/app/icon.svg"), iconSvg({ radius: 112 }) + "\n");
console.log("  src/app/icon.svg (favicon)");
await png("src/app/apple-icon.png", 180);
await png("public/icons/icon-192.png", 192);
await png("public/icons/icon-512.png", 512);
await png("public/icons/maskable-512.png", 512, { scale: 0.72 });
