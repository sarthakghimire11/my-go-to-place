import sharp from 'sharp';

/** Draws original placeholder "food photography" so the demo works with no downloads. */
const PALETTES = [
  ['#2a0a10', '#e2a63b', '#8c1c2b', '#4f7a3a'],
  ['#14100d', '#f0d9a8', '#b5451f', '#6b8f3c'],
  ['#3b0d17', '#d98c2b', '#f3e2c0', '#2f5d3a'],
  ['#0f0b0a', '#c9a44c', '#a3263a', '#e8d5a3'],
  ['#4a1420', '#e8c26a', '#5a2d0c', '#88a04a'],
];

// Small seeded random generator: the same seed always gives the same picture.
const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

export async function dishArt(seed, width = 800, height = 1000) {
  const rand = random(seed * 7919 + 13);
  const [bg, main, accent, herb] = PALETTES[seed % PALETTES.length];
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) * 0.38;
  const scatter = (count, radius, size, colour, opacity = 1) =>
    Array.from({ length: count }, () => {
      const angle = rand() * Math.PI * 2;
      const distance = Math.sqrt(rand()) * radius;
      const x = cx + Math.cos(angle) * distance;
      const y = cy + Math.sin(angle) * distance;
      return `<ellipse cx="${x}" cy="${y}" rx="${size * (0.6 + rand())}" ry="${size * (0.4 + rand() * 0.6)}"
        fill="${colour}" opacity="${opacity}" transform="rotate(${rand() * 180} ${x} ${y})"/>`;
    }).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <radialGradient id="bg"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#070505"/></radialGradient>
      <radialGradient id="food" cx="0.4" cy="0.35"><stop offset="0" stop-color="${main}"/><stop offset="1" stop-color="${accent}"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>
    <ellipse cx="${cx + 18}" cy="${cy + 28}" rx="${r * 1.12}" ry="${r * 1.1}" fill="#000" opacity="0.45"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 1.12}" fill="#1c1716" stroke="#c9a44c" stroke-width="4"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.9}" fill="#2a2321"/>
    <circle cx="${cx}" cy="${cy}" r="${r * (0.55 + rand() * 0.15)}" fill="url(#food)"/>
    ${scatter(9 + (seed % 5), r * 0.45, r * 0.11, main)}
    ${scatter(14, r * 0.5, r * 0.035, accent)}
    ${scatter(18, r * 0.55, r * 0.028, herb)}
    ${scatter(30, r * 0.8, r * 0.008, '#f3e9d2', 0.8)}
  </svg>`;

  return { buffer: await sharp(Buffer.from(svg)).png().toBuffer() };
}
