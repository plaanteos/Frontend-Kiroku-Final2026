import React, { useEffect, useState } from 'react';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import AnimeCover from '../components/anime/AnimeCover';
import GenreBadge from '../components/anime/GenreBadge';
import LibraryButton from '../components/common/LibraryButton';
import RatingDisplay from '../components/common/RatingDisplay';
import { kirokuApi } from '../services/api';
export default function AnimeDetailView({
  animeId,
  isAlreadyInLibrary,
  onAddToLibrary,
}) {
  const [anime, setAnime] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState('');

  useEffect(() => {
    let active = true;

    const loadDetail = async () => {
      setLoading(true);
      setReviewsError('');
      try {
        const detail = await kirokuApi.getAnimeById(animeId);
        if (active) setAnime(detail);
      } finally {
        if (active) setLoading(false);
      }

      try {
        const animeReviews = await kirokuApi.getResenasPorAnime(animeId);
        if (active && Array.isArray(animeReviews)) setReviews(animeReviews);
      } catch (error) {
        if (active) setReviewsError(error.message || 'No se pudieron cargar las reseñas.');
      }
    };

    setAnime(null);
    setReviews([]);
    loadDetail();

    return () => {
      active = false;
    };
  }, [animeId]);

  if (loading) {
    return <div className="text-sm text-slate-400 text-center py-12"></div>;
  }
  
  return (
    <article className="flex flex-col gap-6">

      <section className="p-5 sm:p-7 rounded-3xl bg-superficie border border-[#21263d] flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row gap-5">
          <AnimeCover
            anime={anime}
            className="w-32 h-44 rounded-xl bg-profundo shadow-md flex-shrink-0"
            placeholderSize="300x450"
          />
          <div className="flex flex-col gap-3">
            <div>
              <h1 className="text-2xl font-black text-white">{anime.titulo}</h1>
              {anime.tituloOriginal && (
                <p className="text-sm text-slate-400 italic mt-1">{anime.tituloOriginal}</p>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <RatingDisplay value={anime.calificacionPromedio || 0} icon trailingStar />
              <span className="text-slate-500">({anime.totalResenas || 0} reseñas)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(anime.generos) && anime.generos.map((genre) => (
                <GenreBadge key={genre}>{genre}</GenreBadge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="px-3 py-1.5 rounded-lg bg-profundo">Episodios: {anime.totalEpisodios > 0 ? anime.totalEpisodios : 'Continuo'}</span>
              <span className="px-3 py-1.5 rounded-lg bg-profundo">Estado: {anime.estadoEmision || '—'}</span>
              <span className="px-3 py-1.5 rounded-lg bg-profundo">Año: {anime.anioEstreno || '—'}</span>
            </div>
            <LibraryButton
              variant="detail"
              isAdded={isAlreadyInLibrary}
              onAdd={() => onAddToLibrary(anime._id, anime.titulo)}
            />
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Sinopsis</h2>
          <p className="text-sm text-slate-300 leading-relaxed bg-profundo p-4 rounded-xl border border-[#1e2338]">
            {anime.sinopsis || 'Sin sinopsis disponible.'}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-300" />
          Reseñas de la comunidad
        </h2>
        {reviewsError && <p className="text-xs text-amber-300">{reviewsError}</p>}
        {reviews.length ? (
          reviews.map((review) => {
            const author = review.usuario_id || {};
            return (
              <div key={review._id} className="p-4 rounded-xl bg-superficie border border-[#21263d]">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-bold text-white">{author.nombre || 'Usuario'}</span>
                  <RatingDisplay value={review.calificacion} max={10} className="text-xs font-bold" />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{review.texto}</p>
              </div>
            );
          })
        ) : (
          !reviewsError && (
            <p className="text-xs text-slate-500 text-center py-5 bg-superficie rounded-xl border border-[#21263d]">
              Aún no hay reseñas registradas para este anime.
            </p>
          )
        )}
      </section>
    </article>
  );
}
