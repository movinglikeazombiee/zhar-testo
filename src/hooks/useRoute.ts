import { useSyncExternalStore } from 'react';
import type { CategoryId } from '../types';

const routes = ['home', 'menu', 'pizza', 'kebab', 'shawarma', 'bakery', 'new', 'favorites', 'about', 'catering', 'contacts'] as const;

export type Route = CategoryId | (typeof routes)[number];

/**
 * Pages live after "#" in the address: GitHub Pages serves only index.html,
 * so an address like /pizza would answer 404 after a reload.
 */
export const href = (route: Route) => (route === 'home' ? '#/' : `#/${route}`);

export const navigate = (route: Route) => {
  window.location.hash = href(route);
};

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const read = (): Route => routes.find((route) => `#/${route}` === window.location.hash) ?? 'home';

export const useRoute = () => useSyncExternalStore(subscribe, read);
