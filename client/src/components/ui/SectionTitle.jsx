export default function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="mb-6 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">✦ {eyebrow} ✦</p>
      <h2 className="mt-2 text-4xl md:text-5xl">{title}</h2>
      {children && <p className="mx-auto mt-2 max-w-xl text-sm text-cream/60">{children}</p>}
    </div>
  );
}
