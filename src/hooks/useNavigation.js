import { useCallback, useEffect, useState } from 'react';

const routes = {
  catalogo: '/catalogo',
  dashboard: '/dashboard',
  biblioteca: '/biblioteca',
  resenas: '/resenas',
  perfil: '/perfil',
  admin: '/admin',
  fichatecnica: '/fichatecnica'
};

function resolvePathToNav(pathname = '/') {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return 'catalogo';
  if (/^\/fichatecnica\/[^/]+$/.test(clean)) return 'fichatecnica';
  return Object.keys(routes).find((key) => key !== 'fichatecnica' && routes[key] === clean) || '404';
}

export default function useNavigation() {
  const [currentPath, setCurrentPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [targetReviewAnimeId, setTargetReviewAnimeId] = useState('');
  const animeId = currentPath.match(/^\/fichatecnica\/([^/]+)\/?$/)?.[1] || '';

  const navigate = useCallback((navId, extraAnimeId = null) => {
    if (navId === 'resenas' && extraAnimeId) setTargetReviewAnimeId(extraAnimeId);
    const targetUrl = navId === 'fichatecnica' && extraAnimeId
      ? `${routes.fichatecnica}/${encodeURIComponent(extraAnimeId)}`
      : routes[navId] || routes.catalogo;
    window.history.pushState(null, '', targetUrl);
    setCurrentPath(targetUrl);
  }, []);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { currentPath, activeNav: resolvePathToNav(currentPath), animeId, targetReviewAnimeId, navigate };
}
