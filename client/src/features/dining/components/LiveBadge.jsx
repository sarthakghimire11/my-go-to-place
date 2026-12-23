export default function LiveBadge({ live }) {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cream/60">
      <span className={`h-2 w-2 rounded-full ${live ? 'animate-pulse bg-green-400' : 'bg-cream/30'}`} />
      {live ? 'Live' : 'Reconnecting'}
    </span>
  );
}
