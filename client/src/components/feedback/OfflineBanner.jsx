import { useSyncExternalStore } from 'react';

const subscribe = (notify) => {
  window.addEventListener('online', notify);
  window.addEventListener('offline', notify);
  return () => {
    window.removeEventListener('online', notify);
    window.removeEventListener('offline', notify);
  };
};

export default function OfflineBanner() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine);
  if (online) return null;
  return <p role="status" className="fixed inset-x-0 top-0 z-50 bg-maroon-light py-1 text-center text-sm">You are offline. Changes cannot be saved.</p>;
}
