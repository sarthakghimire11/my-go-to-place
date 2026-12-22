import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#6d0f1f" stroke="#c9a44c" />
        <path d="M11 7v7a3 3 0 0 0 2 3v8M9 7v6M13 7v6M22 25V7c-3 2-4 6-3 11h3" fill="none" stroke="#e6c878" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-wide">My Go To Place</span>
    </Link>
  );
}
