import { useCallback, useState } from 'react';
import { kirokuApi } from '../services/api';

export default function useAnimeDetail() {
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [animeReviews, setAnimeReviews] = useState([]);

  const openDetail = useCallback(async (anime) => {
    setSelectedAnime(anime);
    setAnimeReviews([]);
    try {
      const fullAnime = await kirokuApi.getAnimeById(anime._id);
      if (fullAnime) setSelectedAnime(fullAnime);
    } catch (err) {
      console.warn('Error al cargar el detalle del anime:', err.message);
    }

    try {
      const reviews = await kirokuApi.getResenasPorAnime(anime._id);
      if (Array.isArray(reviews)) setAnimeReviews(reviews);
    } catch (err) {
      console.warn('Error al cargar las reseñas del anime:', err.message);
    }
  }, []);

  const closeDetail = useCallback(() => setSelectedAnime(null), []);

  return { selectedAnime, animeReviews, openDetail, closeDetail };
}
