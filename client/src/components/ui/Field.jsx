import { useId, useState } from 'react';

export default function Field({ label, hint, type = 'text', as: Tag = 'input', error, children, ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <Tag id={id} className={error ? 'input border-red-400' : 'input'} aria-invalid={Boolean(error)} {...(Tag === 'input' && { type: isPassword && visible ? 'text' : type })} {...props}>
          {children}
        </Tag>
        {isPassword && (
          <button type="button" onClick={() => setVisible((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gold">
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-1 text-xs text-red-300">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-cream/45">{hint}</p>}
    </div>
  );
}
