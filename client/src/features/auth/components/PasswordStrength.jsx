import { passwordChecks } from '../validation/rules.js';

export default function PasswordStrength({ value = '' }) {
  const passed = passwordChecks.filter(([, ok]) => ok(value)).length;
  return (
    <div>
      <div className="flex gap-1" aria-hidden="true">
        {passwordChecks.map(([label], i) => (
          <span key={label} className={`h-1.5 flex-1 rounded-full ${i < passed ? (passed === 4 ? 'bg-gold' : 'bg-maroon-light') : 'bg-ink-700'}`} />
        ))}
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-x-4 text-xs">
        {passwordChecks.map(([label, ok]) => (
          <li key={label} className={ok(value) ? 'text-gold' : 'text-cream/45'}>{ok(value) ? '✓' : '○'} {label}</li>
        ))}
      </ul>
    </div>
  );
}
