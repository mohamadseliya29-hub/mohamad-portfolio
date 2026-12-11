import { useEffect, useState } from 'react';

export function usePrefersDark() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const stored = window.localStorage.getItem('ms-theme');
    if (stored === 'light') return false;
    if (stored === 'dark') return true;
    return true; // default dark for this cinematic site
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.removeAttribute('data-theme');
      window.localStorage.setItem('ms-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      window.localStorage.setItem('ms-theme', 'light');
    }
  }, [dark]);

  return { dark, setDark, toggle: () => setDark((d) => !d) };
}
