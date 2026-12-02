import { useCallback, useState } from 'react';
import { kirokuApi } from '../services/api';

function getInitialLibraryMap() {
  try {
    const cached = localStorage.getItem('kiroku_library_ids');
    return cached ? JSON.parse(cached) : {};
  } catch (err) {
    console.warn('Error al leer la biblioteca guardada:', err.message);
    return {};
  }
}

export default function useLibrary(showToast) {
  const [libraryMap, setLibraryMap] = useState(getInitialLibraryMap);

  const clearLibrary = useCallback(() => {
    setLibraryMap({});
    localStorage.removeItem('kiroku_library_ids');
  }, []);

  const cargarBiblioteca = useCallback(async () => {
    if (!localStorage.getItem('kiroku_token')) {
      clearLibrary();
      return;
    }
    try {
      const res = await kirokuApi.getSeguimientos();
      if (Array.isArray(res)) {
        const mapa = {};
        res.forEach((s) => {
          const aId = s.anime_id?._id || s.anime_id;
          if (aId) mapa[String(aId)] = true;
        });
        setLibraryMap(mapa);
        localStorage.setItem('kiroku_library_ids', JSON.stringify(mapa));
      }
    } catch (err) {
      console.warn('Error al cargar biblioteca:', err.message);
    }
  }, [clearLibrary]);

  const markInLibrary = useCallback((animeId) => {
    setLibraryMap((prev) => {
      const nuevo = { ...prev, [String(animeId)]: true };
      localStorage.setItem('kiroku_library_ids', JSON.stringify(nuevo));
      return nuevo;
    });
  }, []);

  const addToLibrary = useCallback(async (animeId, titulo = 'Anime') => {
    if (!localStorage.getItem('kiroku_token')) {
      showToast('Debes iniciar sesión para agregar animes a tu biblioteca.');
      return false;
    }

    try {
      await kirokuApi.crearSeguimiento(animeId, 'Viendo', 0);
      markInLibrary(animeId);
      showToast(`"${titulo}" agregado a tu biblioteca`);
      return true;
    } catch (err) {
      showToast(`Aviso: ${err.message}`);
      if (err.message && err.message.toLowerCase().includes('ya tenés')) {
        markInLibrary(animeId);
      }
      return false;
    }
  }, [markInLibrary, showToast]);

  return { libraryMap, cargarBiblioteca, clearLibrary, addToLibrary };
}
