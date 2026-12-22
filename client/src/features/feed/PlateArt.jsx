const STEAM = ['M170 120c-18-22 20-34 2-62', 'M220 105c-18-24 20-38 2-70', 'M268 122c-16-22 18-32 2-58'];

/** Original vector illustration used on the landing and auth screens. */
export default function PlateArt({ className = '' }) {
  return (
    <svg viewBox="0 0 440 440" className={className} aria-hidden="true">
      <circle cx="220" cy="240" r="190" fill="#430812" opacity="0.55" />
      <circle cx="220" cy="240" r="160" fill="#151010" stroke="#c9a44c" strokeWidth="3" />
      <circle cx="220" cy="240" r="132" fill="#f3e9d6" />
      <circle cx="220" cy="240" r="118" fill="none" stroke="#c9a44c" strokeDasharray="2 9" strokeWidth="3" />
      <path d="M130 260c10-70 80-95 135-70s58 92 4 112-148 22-139-42z" fill="#94182d" />
      <path d="M152 254c14-46 66-58 102-42s40 60 6 74-116 16-108-32z" fill="#e2a63b" />
      {[[182, 232], [232, 222], [262, 262], [205, 268]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="25" ry="19" fill="#f7dfaa" />
          <path d={`M${x - 14} ${y - 4}q14 -16 28 0m-20 2q6 -10 12 0`} fill="none" stroke="#b5451f" strokeWidth="2" />
        </g>
      ))}
      {[[160, 285], [290, 232], [215, 195], [255, 295], [185, 200]].map(([x, y], i) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="11" ry="5" fill="#4f7a3a" transform={`rotate(${i * 47} ${x} ${y})`} />
      ))}
      {STEAM.map((d, i) => (
        <path key={d} d={d} className="steam" style={{ animationDelay: `${i * 1.1}s` }} fill="none" stroke="#f3e9d6" strokeWidth="5" strokeLinecap="round" />
      ))}
    </svg>
  );
}
