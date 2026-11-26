import { writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const RED = "#A6262C";
const DARK = "#1B1F24";
const WHITE = "#FFFFFF";

/**
 * Wall-sign mark — final photo match.
 * viewBox: 0 0 240 260
 */
function iconMarkup({ stroke }) {
  const L = 16;
  const divX = 108;
  const peakX = 154;
  const R = 220;

  const leftTop = 72;
  const leftPeak = 18;
  const housePeak = 30;
  const eave = 90;
  const base = 238;

  const sw = 13;
  const gap = 5.5;
  const redSw = 10;
  const gSw = 13;

  const inset = sw / 2 + gap;

  const pL = L + inset;
  const pR = divX - sw / 2 - gap;
  const slopeY = (x) =>
    leftTop + ((leftPeak - leftTop) / (divX - L)) * (x - L);
  const pTopL = leftTop + inset * 0.55;
  const pTopR = slopeY(pR) + inset * 0.45;
  // Red extends lower — tighter white channel above base
  const pBot = base - sw / 2 - gap - 8;

  const hL = divX + sw / 2 + gap + 1;
  const hR = R - inset;
  const hPeakY = housePeak + inset * 0.5;
  const hEave = eave + 1;
  const hBot = pBot;

  // G with clear white margin inside house
  const gL = hL + 11;
  const gR = hR - 11;
  const gT = 108;
  const gB = hBot - 8;
  const spurY = 148;
  const spurX = gL + 40;
  const openDrop = 15;

  const outer = `
    M ${L} ${leftTop}
    L ${divX} ${leftPeak}
    L ${divX} ${eave}
    L ${peakX} ${housePeak}
    L ${R} ${eave}
    L ${R} ${base}
    L ${L} ${base}
    Z`;

  return `
  <path d="${outer}" fill="${WHITE}"/>

  <path d="
    M ${pL} ${pTopL}
    L ${pR} ${pTopR}
    L ${pR} ${pBot}
    L ${pL} ${pBot}
    Z
  " fill="${RED}"/>

  <path d="
    M ${hL} ${hEave}
    L ${peakX} ${hPeakY}
    L ${hR} ${hEave}
    L ${hR} ${hBot}
    L ${hL} ${hBot}
    Z
  " fill="none" stroke="${RED}" stroke-width="${redSw}"
    stroke-linejoin="miter" stroke-linecap="square"/>

  <g fill="none" stroke="${DARK}" stroke-width="${gSw}"
     stroke-linecap="square" stroke-linejoin="miter">
    <path d="M ${gL} ${gT} V ${gB}"/>
    <path d="M ${gL} ${gT} H ${gR}"/>
    <path d="M ${gR} ${gT} V ${gT + openDrop}"/>
    <path d="M ${gL} ${gB} H ${gR}"/>
    <path d="M ${gR} ${spurY} V ${gB}"/>
    <path d="M ${gR} ${spurY} H ${spurX}"/>
  </g>

  <rect x="${L + sw * 0.55}" y="${base - sw / 2 - 12}"
        width="${R - L - sw * 1.1}" height="9" fill="${RED}"/>

  <path d="${outer}" fill="none" stroke="${stroke}" stroke-width="${sw}"
        stroke-linejoin="miter"/>
  <line x1="${divX}" y1="${leftPeak}" x2="${divX}" y2="${base}"
        stroke="${stroke}" stroke-width="${sw}" stroke-linecap="square"/>
  <line x1="${L}" y1="${base}" x2="${R}" y2="${base}"
        stroke="${stroke}" stroke-width="${sw}" stroke-linecap="square"/>
`;
}

function logoSvg({ light = false } = {}) {
  const nameFill = light ? WHITE : DARK;
  const barFill = light ? WHITE : DARK;
  const barText = light ? DARK : WHITE;
  const stroke = light ? WHITE : DARK;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300">
  <g transform="translate(6,8) scale(1.05)">
    ${iconMarkup({ stroke })}
  </g>
  <g transform="translate(280,48)">
    <text x="0" y="84" fill="${nameFill}" font-family="DejaVu Sans" font-size="86" font-weight="700" letter-spacing="2">ΓΚΙΟΚΑ Ε.</text>
    <rect x="0" y="106" width="560" height="56" rx="1" fill="${barFill}"/>
    <text x="280" y="144" fill="${barText}" font-family="DejaVu Sans" font-size="32" font-weight="700" letter-spacing="3.5" text-anchor="middle">Construction</text>
  </g>
</svg>`;
}

function iconOnlySvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="260" viewBox="0 0 240 260">
  ${iconMarkup({ stroke: DARK })}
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
console.log("done");
