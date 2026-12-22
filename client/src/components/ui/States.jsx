export function EmptyState({ title, children }) {
  return (
    <div className="card px-6 py-14 text-center">
      <h3 className="text-2xl text-gold">{title}</h3>
      {children && <div className="mt-2 text-sm text-cream/60">{children}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="card border-maroon-light px-6 py-10 text-center">
      <p className="text-sm">{message}</p>
      {onRetry && <button type="button" className="btn-ghost mt-4" onClick={onRetry}>Try again</button>}
    </div>
  );
}
