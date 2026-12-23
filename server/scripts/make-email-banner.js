// Renders the email header image. Gmail cannot show SVG, so we ship a PNG.
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const steam = [500, 540, 580]
  .map((x) => `<path d="M${x} 62c-14-16 14-24 0-42" fill="none" stroke="#f3e9d6" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`)
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="360" viewBox="0 0 620 200">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6d0f1f"/><stop offset="1" stop-color="#0c0909"/></linearGradient></defs>
  <rect width="620" height="200" fill="url(#g)"/>
  <circle cx="540" cy="125" r="62" fill="#151010" stroke="#c9a44c" stroke-width="3"/>
  <circle cx="540" cy="125" r="48" fill="#f3e9d6"/>
  <circle cx="540" cy="125" r="32" fill="#b5451f"/>
  <g fill="#f7dfaa"><ellipse cx="528" cy="116" rx="12" ry="9"/><ellipse cx="553" cy="122" rx="12" ry="9"/><ellipse cx="536" cy="140" rx="12" ry="9"/></g>
  ${steam}
  <text x="44" y="96" font-family="Georgia, serif" font-size="44" fill="#e6c878">My Go To Place</text>
  <text x="46" y="130" font-family="Georgia, serif" font-style="italic" font-size="20" fill="#f3e9d6">Every table has a story.</text>
  <rect x="46" y="148" width="90" height="3" fill="#c9a44c"/>
</svg>`;

const target = fileURLToPath(new URL('../src/services/email/assets/banner.png', import.meta.url));
await sharp(Buffer.from(svg)).png({ palette: true }).toFile(target);
console.log(`Wrote ${target}`);
