import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { view: 'home' }
  | { view: 'product'; slug: string }
  | { view: 'checkout' }
  | { view: 'orders' };

export const parseHashRoute = (hash: string): AppRoute => {
  const clean = hash.replace(/^#\/?/, '').split('?')[0].trim();
  if (!clean || clean === '/') return { view: 'home' };
  if (clean.startsWith('product/')) {
    const slug = clean.slice('product/'.length);
    return slug ? { view: 'product', slug } : { view: 'home' };
  }
  if (clean === 'checkout') return { view: 'checkout' };
  if (clean === 'orders') return { view: 'orders' };
  return { view: 'home' };
};

export const useHashRoute = () => {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { view: 'home' },
  );

  useEffect(() => {
    const handleChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleChange);
    return () => window.removeEventListener('hashchange', handleChange);
  }, []);

  const navigate = useCallback((path: string, options?: { scrollTop?: boolean }) => {
    const normalized = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    } else {
      setRoute(parseHashRoute(normalized));
    }
    if (options?.scrollTop !== false) {
      window.scrollTo(0, 0);
    }
  }, []);

  return { route, navigate };
};
