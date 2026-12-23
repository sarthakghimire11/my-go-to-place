import GuestHeader from '../../components/layout/GuestHeader.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import FeedGrid from '../feed/FeedGrid.jsx';
import Hero from './sections/Hero.jsx';
import Highlights from './sections/Highlights.jsx';
import HowItWorks from './sections/HowItWorks.jsx';
import RestaurantBand from './sections/RestaurantBand.jsx';

export default function GuestLanding() {
  return (
    <>
      <GuestHeader />
      <main className="mx-auto max-w-6xl space-y-20 px-4 py-6 md:px-6">
        <Hero />
        <section>
          <SectionTitle eyebrow="Highlights" title="Why eat with us" />
          <Highlights />
        </section>
        <HowItWorks />
        <section id="grid" className="scroll-mt-24">
          <SectionTitle eyebrow="On the table today" title="Places to go">Log in to see menus and tables.</SectionTitle>
          <FeedGrid />
        </section>
        <RestaurantBand />
      </main>
    </>
  );
}
