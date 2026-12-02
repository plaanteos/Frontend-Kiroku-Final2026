import React from 'react';
import AnimeCover from './AnimeCover';

export default function RankingList({ title, description, icon, items, emptyMessage, onOpenDetail, renderValue }) {
  return (
    <div className="p-5 rounded-3xl bg-superficie border border-[#21263d] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          {icon}
          <span>{title}</span>
        </h3>
        <span className="text-[10px] text-slate-500">{description}</span>
      </div>

      <div className="divide-y divide-[#1b1f33]">
        {items && items.length > 0 ? items.map((anime, index) => (
          <div
            key={anime._id || index}
            onClick={() => onOpenDetail && onOpenDetail(anime)}
            className="py-2.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#181a2b] px-2 rounded-xl transition-colors"
            title="Ver ficha técnica"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-slate-500 font-mono w-4">#{index + 1}</span>
              {anime.imagenPortada && (
                <AnimeCover
                  anime={anime}
                  className="w-8 h-10 rounded-md bg-profundo"
                  hideOnError
                  referrerPolicy={null}
                />
              )}
              <span className="text-xs font-semibold text-white hover:text-purple-300 transition-colors">
                {anime.titulo}
              </span>
            </div>
            {renderValue(anime)}
          </div>
        )) : (
          <p className="text-xs text-slate-500 py-4 text-center">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}
