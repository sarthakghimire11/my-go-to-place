import SectionTitle from '../../../components/ui/SectionTitle.jsx';

const STEPS = [
  ['Discover', 'Browse photos from restaurants in a feed that changes every visit.'],
  ['Explore', 'Open a place to see its menu, story and takeaway details.'],
  ['Reserve', 'Choose your table on the floor plan and pick a time.'],
];

export default function HowItWorks() {
  return (
    <section>
      <SectionTitle eyebrow="How it works" title="Three courses, no waiting" />
      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="border-t border-gold/30 pt-4">
            <span className="font-display text-6xl text-gold/50">0{i + 1}</span>
            <h3 className="text-2xl">{title}</h3>
            <p className="text-sm text-cream/60">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
