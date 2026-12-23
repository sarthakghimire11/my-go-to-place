import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';

export default function GuestHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-gold/15 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Logo />
        <div className="flex gap-2">
          
          <Link to="/login" className="btn-ghost">Log in</Link>
          <Link to="/register/customer" className="btn-gold">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
