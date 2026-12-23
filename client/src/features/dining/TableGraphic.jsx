import { motion } from 'framer-motion';

import { STATUS } from './tableStatus.js';

const SIZES = { round: [110, 110], square: [110, 110], long: [190, 110] };

/** Spreads chairs along the top and bottom edges (or around a round table). */
function chairPositions(shape, seats, width, height) {
  if (shape === 'round') {
    return Array.from({ length: seats }, (_, i) => {
      const angle = (i / seats) * Math.PI * 2 - Math.PI / 2;
      return [width / 2 + Math.cos(angle) * 43, height / 2 + Math.sin(angle) * 43];
    });
  }
  const top = Math.ceil(seats / 2);
  const row = (count, y) => Array.from({ length: count }, (_, i) => [20 + ((width - 40) / count) * (i + 0.5), y]);
  return [...row(top, 13), ...row(seats - top, height - 13)];
}

export default function TableGraphic({ table, isSelected, onSelect, selectTaken, index }) {
  const [width, height] = SIZES[table.shape];
  const taken = table.status !== 'available';
  const status = isSelected ? '#e6c878' : STATUS[table.status].colour;
  const top = { fill: '#f3e9d6', stroke: status, strokeWidth: 4 };

  return (
    <motion.button type="button" disabled={!onSelect || (taken && !selectTaken)} onClick={() => onSelect?.(table)} aria-pressed={isSelected}
      aria-label={`Table ${table.label}, ${table.seats} seats, ${table.status}`}
      initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: isSelected ? 1.1 : 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 16, delay: index * 0.07 }}
      whileHover={(taken && !selectTaken) || !onSelect ? undefined : { y: -6 }}
      className="disabled:cursor-default">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={taken && !isSelected ? 'opacity-60' : ''}>
        {isSelected && (
          <motion.rect x="2" y="2" width={width - 4} height={height - 4} rx="24" fill="none" stroke="#e6c878"
            animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.4 }} />
        )}
        {chairPositions(table.shape, table.seats, width, height).map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 7} y={y - 7} width="14" height="14" rx="5" fill="#8a6a3b" />
        ))}
        {table.shape === 'round'
          ? <circle cx={width / 2} cy={height / 2} r="31" {...top} />
          : <rect x="18" y="24" width={width - 36} height={height - 48} rx="10" {...top} />}
        <motion.circle cx={width / 2} cy={height / 2 - 10} r="4" fill="#e2a63b"
          animate={{ scale: [1, 1.35, 0.9, 1] }} transition={{ repeat: Infinity, duration: 1.8, delay: index * 0.2 }} />
        <text x={width / 2} y={height / 2 + 10} textAnchor="middle" fontSize="13" fontWeight="700" fill="#430812">{table.label}</text>
      </svg>
    </motion.button>
  );
}
