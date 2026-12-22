import { hourLabel } from '../../utils/format.js';

const Block = ({ title, children }) => (
  <section className="card p-5">
    <h3 className="mb-2 text-2xl text-gold">{title}</h3>
    <div className="whitespace-pre-line text-sm text-cream/75">{children}</div>
  </section>
);

export default function AboutPanel({ restaurant }) {
  const { story, address, phone, openHour, closeHour, takeaway } = restaurant;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2"><Block title="Our story">{story || 'Story coming soon.'}</Block></div>
      <Block title="Visit us">
        {address || 'Address coming soon.'}{'\n'}
        Open {hourLabel(openHour)} to {hourLabel(closeHour)}{'\n'}
        <a className="text-gold" href={`tel:${phone}`}>{phone}</a>
      </Block>
      <Block title="Takeaway">
        {takeaway?.enabled
          ? `Available · ready in about ${takeaway.prepMinutes} minutes\n${takeaway.note}`
          : 'Not offered at the moment.'}
      </Block>
    </div>
  );
}
