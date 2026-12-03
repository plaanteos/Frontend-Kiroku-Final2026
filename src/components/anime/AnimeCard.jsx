import React from 'react';
import { ExternalLink } from 'lucide-react';
import AnimeCover from './AnimeCover';
import GenreBadge from './GenreBadge';
import LibraryButton from '../common/LibraryButton';
import RatingDisplay from '../common/RatingDisplay';

export default function AnimeCard({ anime, isAdded, onAddToLibrary, onOpenDetail }) {
  return (
    <div className="p-3 rounded-2xl bg-superficie border border-[#21263d] hover:border-purple-500/40 transition-all flex flex-col justify-between gap-3 group">
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-profundo">
        <AnimeCover
          anime={anime}
          className="w-full h-full group-hover:scale-105 transition-transform"
          loading="lazy"
          placeholderSize="300x450"
        />
        <div className="absolute top-2 left-2 flex items-center bg-black/80 px-2 py-0.5 rounded-md text-[11px] font-bold border border-[#2a304e]">
          <RatingDisplay value={anime.calificacionPromedio || 0} icon iconClassName="w-3 h-3" />
        </div>
        <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] text-purple-300 font-semibold border border-[#2a304e]">
          {anime.totalEpisodios > 0 ? `${anime.totalEpisodios} ep` : 'Emisión'}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-xs font-bold text-white line-clamp-1 group-hover:text-purple-300">
          {anime.titulo}
        </h3>
        <div className="flex flex-wrap gap-1 max-h-12 overflow-hidden">
          {Array.isArray(anime.generos) && anime.generos.length > 0 ? (
            anime.generos.map((g) => <GenreBadge key={g} variant="catalog">{g}</GenreBadge>)
          ) : (
            <span className="text-[10px] text-slate-500">Sin géneros</span>
          )}
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
          <span>{anime.estadoEmision}</span>
          <span>{anime.anioEstreno || '—'}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 pt-2 border-t border-[#1b1f33]">
        <LibraryButton isAdded={isAdded} onAdd={() => onAddToLibrary && onAddToLibrary(anime._id, anime.titulo)} />
        <button
          onClick={() => onOpenDetail(anime)}
          className="w-full py-1 rounded-lg text-[11px] text-slate-400 hover:text-purple-300 flex items-center justify-center gap-1 transition-colors cursor-pointer"
        >
          <span>Ficha técnica</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
