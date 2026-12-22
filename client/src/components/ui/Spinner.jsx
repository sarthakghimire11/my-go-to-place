export default function Spinner() {
  return (
    <div role="status" className="flex justify-center py-16">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
