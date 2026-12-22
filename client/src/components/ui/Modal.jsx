import { useEffect, useRef } from 'react';

/** The native <dialog> gives focus trapping and Escape-to-close for free. */
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onClose(); }}
      className="card w-[min(92vw,34rem)] p-0 text-cream backdrop:bg-black/80">
      <div className="flex items-center justify-between border-b border-gold/15 px-5 py-3">
        <h2 className="text-2xl text-gold">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="text-2xl leading-none">×</button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
