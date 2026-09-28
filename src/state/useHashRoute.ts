import { useEffect, useState } from 'react';
import { parseRoute } from '../lib/route';
import type { Route } from '../lib/route';

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Navigating between views should land at the top, like a page load would.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  return route;
}
