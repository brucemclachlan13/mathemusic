export type Route = 'app' | 'about' | 'resources';

/** Anything that isn't an exact 'about'/'resources' match (including share-link hashes) falls back to 'app'. */
export function parseRoute(hash: string): Route {
  const normalized = hash.replace(/^#/, '').toLowerCase();
  if (normalized === 'about') return 'about';
  if (normalized === 'resources') return 'resources';
  return 'app';
}
