import { copyFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const RED = "#A6262C";
const DARK = "#1B1F24";
const WHITE = "#FFFFFF";

/**
 * Flat recreation of the physical wall sign.
 * Key: charcoal frames with white channel gaps around red accents
 * (the 3D sign's layered look, flattened).
 */
function iconMarkup({ stroke }) {
  const ox = 24; // outer left
  const oy = 48; // outer left top
  const divX = 90;
  const peakX = 158;
  const rx = 230; // outer right
  const topL = 14;
  const topR = 20;
  const eave = 96;
  const by = 210; // baseline y
  const outer = 12;
  const inner = 8;
  const gap = 5; // white channel between dark frame and red

  // Inner bounds of left tower (inside dark frame + gap)
  const lx1 = ox + outer / 2 + gap;
  const ly1 = oy + 6;
  const lx2 = divX - outer / 2 - gap;
  const ly2 = by - outer / 2 - gap - 8;

  // House inner red stroke inset
  const hx = divX + gap + 2;
  const hPeak = peakX;
  const hR = rx - gap - 2;
  const hEave = eave + 4;
  const hTop = topR + 8;
  const hBot = by - outer / 2 - gap - 8;

  // G
  const gL = divX + 22;
  const gR = rx - 28;
  const gT = 118;
  const gB = 178;
  const spurY = 154;
  const spurX = 152;

  return `
  <!-- Outer combined dark silhouette (left tower + house) -->
  <path d="
    M ${ox} ${oy}
    L ${divX} ${topL}
    L ${divX} ${eave}
    L ${peakX} ${topR}
    L ${rx} ${eave}
    L ${rx} ${by}
    L ${ox} ${by}
    Z
  " fill="${WHITE}" stroke="${stroke}" stroke-width="${outer}" stroke-linejoin="miter"/>

  <!-- Shared divider -->
  <line x1="${divX}" y1="${topL}" x2="${divX}" y2="${by}"
        stroke="${stroke}" stroke-width="${outer}" stroke-linecap="square"/>

  <!-- Left tower red fill (inset — white channel around it) -->
  <path d="
    M ${lx1} ${ly1 + 8}
    L ${lx2} ${topL + outer + gap + 4}
    L ${lx2} ${ly2}
    L ${lx1} ${ly2}
    Z
  " fill="${RED}"/>

  <!-- House red inner stroke (roof + right + base), inset from dark frame -->
  <path d="
    M ${hx} ${hEave}
    L ${hPeak} ${hTop}
    L ${hR} ${hEave}
    L ${hR} ${hBot}
    L ${hx} ${hBot}
  " fill="none" stroke="${RED}" stroke-width="${inner}" stroke-linejoin="miter" stroke-linecap="square"/>

  <!-- Blocky G -->
  <g fill="none" stroke="${DARK}" stroke-width="12" stroke-linecap="square" stroke-linejoin="miter">
    <path d="M${gL} ${gT} V${gB}"/>
    <path d="M${gL} ${gT} H${gR}"/>
    <path d="M${gL} ${gB} H${gR}"/>
    <path d="M${gR} ${gT} V${gT + 20}"/>
    <path d="M${gR} ${spurY} V${gB}"/>
    <path d="M${gR} ${spurY} H${spurX}"/>
  </g>

  <!-- Restroke outer silhouette on top -->
  <path d="
    M ${ox} ${oy}
    L ${divX} ${topL}
    L ${divX} ${eave}
    L ${peakX} ${topR}
    L ${rx} ${eave}
    L ${rx} ${by}
    L ${ox} ${by}
    Z
  " fill="none" stroke="${stroke}" stroke-width="${outer}" stroke-linejoin="miter"/>
  <line x1="${divX}" y1="${topL}" x2="${divX}" y2="${by}"
        stroke="${stroke}" stroke-width="${outer}" stroke-linecap="square"/>
`;
}

function logoSvg({ light = false } = {}) {
  const nameFill = light ? WHITE : DARK;
  const barFill = light ? WHITE : DARK;
  const barText = light ? DARK : WHITE;
  const stroke = light ? WHITE : DARK;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="280" viewBox="0 0 1120 280">
  <g transform="translate(10,12) scale(1.02)">
    ${iconMarkup({ stroke })}
  </g>
  <g transform="translate(288,42)">
    <text x="0" y="84" fill="${nameFill}" font-family="DejaVu Sans" font-size="88" font-weight="700" letter-spacing="1.5">ΓΚΙΟΚΑ Ε.</text>
    <rect x="0" y="108" width="600" height="60" rx="1" fill="${barFill}"/>
    <text x="300" y="149" fill="${barText}" font-family="DejaVu Sans" font-size="34" font-weight="700" letter-spacing="2.5" text-anchor="middle">Construction</text>
  </g>
</svg>`;
}

function iconOnlySvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 280 280">
  <g transform="translate(14,18) scale(1.0)">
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

try {
  copyFileSync(
    "/home/ubuntu/.cursor/projects/agent-repos-tmp-8c53c9543966b7af/assets/c8963510-8fe7-4638-8c12-b9b3e66d3953.png",
    "public/images/logo-source-wall.png",
  );
} catch {
  /* optional reference */
}

console.log("done");
