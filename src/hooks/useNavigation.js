import { useCallback, useEffect, useState } from 'react';

const routes = {
  catalogo: '/catalogo',
  dashboard: '/dashboard',
  biblioteca: '/biblioteca',
  resenas: '/resenas',
  perfil: '/perfil',
  admin: '/admin',
};

function resolvePathToNav(pathname = '/') {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return 'catalogo';
  return Object.keys(routes).find((key) => routes[key] === clean) || '404';
}

export default function useNavigation() {
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [targetReviewAnimeId, setTargetReviewAnimeId] = useState('');

  const navigate = useCallback((navId, extraAnimeId = null) => {
    if (extraAnimeId) setTargetReviewAnimeId(extraAnimeId);
    const targetUrl = routes[navId] || routes.catalogo;
    window.history.pushState(null, '', targetUrl);
    setCurrentPath(targetUrl);
  }, []);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { currentPath, activeNav: resolvePathToNav(currentPath), targetReviewAnimeId, navigate };
}
