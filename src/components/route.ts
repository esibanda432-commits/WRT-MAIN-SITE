import { useEffect, useState } from 'react';

export function usePath() {
  const read = () => (window.location.hash.replace(/^#/, '') || '/').split('?')[0];
  const [path, setPath] = useState(read);
  useEffect(() => {
    const f = () => setPath(read());
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);
  return path;
}

let pending: string | null = null;
export const takePending = () => { const p = pending; pending = null; return p; };

// Scroll to a homepage section, navigating home first if needed.
export function goSection(id: string) {
  const onHome = !window.location.hash || window.location.hash === '#/' || window.location.hash === '#';
  if (onHome) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (id === 'who') window.dispatchEvent(new Event('open-industries'));
  } else {
    pending = id;
    window.location.hash = '#/';
  }
}
