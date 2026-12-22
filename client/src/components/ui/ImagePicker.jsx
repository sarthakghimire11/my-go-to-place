import { useEffect, useState } from 'react';
import { useToast } from '../../context/ToastContext.jsx';
import { MAX_UPLOAD_BYTES } from '../../utils/constants.js';

export default function ImagePicker({ label, file, onChange }) {
  const [preview, setPreview] = useState(null);
  const toast = useToast();

  useEffect(() => {
    if (!file) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function pick(event) {
    const next = event.target.files[0];
    event.target.value = '';
    if (!next) return;
    if (next.size > MAX_UPLOAD_BYTES) return toast.error('Image must be 5 MB or smaller');
    onChange(next);
  }

  return (
    <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-gold/30 p-3 hover:border-gold focus-within:border-gold">
      {preview
        ? <img src={preview} alt="Selected preview" className="h-16 w-16 rounded-lg object-cover" />
        : <span className="flex h-16 w-16 items-center justify-center rounded-lg bg-ink text-2xl text-gold">+</span>}
      <span className="text-sm">
        <span className="block font-semibold">{label}</span>
        <span className="text-cream/50">JPG, PNG or WEBP, up to 5 MB</span>
      </span>
      <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} />
    </label>
  );
}
