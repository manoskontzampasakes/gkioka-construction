import { writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const RED = "#A6262C";
const DARK = "#1B1F24";
const WHITE = "#FFFFFF";

/**
 * Real mark structure (from physical sign):
 * - Left: taller mono-pitch volume (red upper fill)
 * - Right: gabled house with blocky G (G's right stem = house right wall)
 * - Red base accent bar
 */
function iconMarkup({ stroke }) {
  return `
  <!-- Left mono-pitch volume -->
  <path d="M18 48 L78 22 L78 214 L18 214 Z"
        fill="${WHITE}" stroke="${stroke}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M18 48 L78 22 L78 118 L18 118 Z" fill="${RED}"/>
  <path d="M18 48 L78 22 L78 214 L18 214 Z"
        fill="none" stroke="${stroke}" stroke-width="10" stroke-linejoin="round"/>

  <!-- Right gabled house -->
  <path d="M70 96 L148 28 L226 96 L226 214 L70 214 Z"
        fill="${WHITE}" stroke="${stroke}" stroke-width="10" stroke-linejoin="round"/>

  <!-- Red base accent under both -->
  <rect x="28" y="198" width="182" height="10" fill="${RED}"/>
  <line x1="18" y1="214" x2="226" y2="214" stroke="${stroke}" stroke-width="10" stroke-linecap="square"/>

  <!-- Blocky G: right stem doubles as house right wall -->
  <g stroke="${DARK}" stroke-width="14" stroke-linecap="square" stroke-linejoin="miter" fill="none">
    <!-- left stem -->
    <path d="M108 118 V186"/>
    <!-- top -->
    <path d="M108 118 H188"/>
    <!-- bottom -->
    <path d="M108 186 H188"/>
    <!-- upper right stem -->
    <path d="M188 118 V142"/>
    <!-- lower right stem -->
    <path d="M188 162 V186"/>
    <!-- inward spur -->
    <path d="M188 162 H148"/>
  </g>
`;
}

function logoSvg({ light = false } = {}) {
  const nameFill = light ? WHITE : DARK;
  const barFill = light ? WHITE : DARK;
  const barText = light ? DARK : WHITE;
  const stroke = light ? WHITE : DARK;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="280" viewBox="0 0 1120 280">
  <g transform="translate(20,18) scale(1.02)">
    ${iconMarkup({ stroke })}
  </g>
  <g transform="translate(300,44)">
    <text x="0" y="84" fill="${nameFill}" font-family="DejaVu Sans" font-size="92" font-weight="700" letter-spacing="2">ΓΚΙΟΚΑ Ε.</text>
    <rect x="0" y="112" width="700" height="66" rx="2" fill="${barFill}"/>
    <text x="350" y="156" fill="${barText}" font-family="DejaVu Sans" font-size="40" font-weight="700" letter-spacing="3" text-anchor="middle">Construction</text>
  </g>
</svg>`;
}

function iconOnlySvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 280 280">
  <g transform="translate(18,20) scale(1.05)">
    ${iconMarkup({ stroke: DARK })}
  </g>
</svg>`;
}

function render(svg, outPath, width) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: {
      fontFiles: [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "public/fonts/Manrope.ttf",
      ],
      loadSystemFonts: true,
      defaultFontFamily: "DejaVu Sans",
    },
    background: "rgba(0,0,0,0)",
  });
  writeFileSync(outPath, resvg.render().asPng());
  console.log("wrote", outPath);
}

const dark = logoSvg({ light: false });
const light = logoSvg({ light: true });
writeFileSync("public/images/logo.svg", dark);
writeFileSync("public/images/logo-light.svg", light);
render(dark, "public/images/logo.png", 1400);
render(light, "public/images/logo-light.png", 1400);

const mark = iconOnlySvg();
writeFileSync("public/images/logo-mark.svg", mark);
render(mark, "public/icon.png", 512);
render(mark, "public/apple-touch-icon.png", 180);
render(mark, "src/app/icon.png", 512);
console.log("done");
