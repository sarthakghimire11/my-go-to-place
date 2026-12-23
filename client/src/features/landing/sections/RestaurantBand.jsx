import { Link } from 'react-router-dom';

export default function RestaurantBand() {
  return (
    <section className="rounded-3xl border-2 border-gold/40 bg-maroon px-6 py-10 text-center">
      <h2 className="text-4xl">Run a restaurant?</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-cream/80">Post your dishes, publish your menu and manage tables from one dashboard.</p>
      <Link to="/register/restaurant" className="btn-gold mt-5">List your restaurant</Link>
    </section>
  );
}
