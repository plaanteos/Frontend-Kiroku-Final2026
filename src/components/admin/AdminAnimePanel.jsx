import React from 'react';
import { Plus, Trash2, Edit, Download, RefreshCw } from 'lucide-react';
import RatingDisplay from '../common/RatingDisplay';
import Button from '../common/Button';
import AnimeCover from '../anime/AnimeCover';
import GenreBadge from '../anime/GenreBadge';
import AdminSearch from '../common/AdminSearch';

export default function AdminAnimePanel({ state }) {
  const {
    loadingAnimes, busquedaAnime, setBusquedaAnime, importQuery, setImportQuery, isImporting,
    animesFiltrados, handleOpenCreate, handleImport, openPatchModal, handleOpenEdit, handleDeleteAnime,
  } = state;

  return (
    <div className="flex flex-col gap-6">
      {/* Barra de herramientas superior */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-superficie-admin border border-[#1e2338]">
        <Button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-600/25 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Crear Serie</span>
        </Button>

        {/* Ingest Assistant */}
        <form onSubmit={handleImport} className="flex items-center gap-2">
          <input
            type="text"
            value={importQuery}
            onChange={(e) => setImportQuery(e.target.value)}
            placeholder="Nombre o ID MyAnimeList..."
            className="bg-profundo border border-[#23273e] focus:border-amber-400 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none w-64 transition-colors"
          />
          <Button
            type="submit"
            disabled={isImporting}
            variant="warning"
            className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
          >
            {isImporting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>Importar MAL</span>
          </Button>
        </form>
      </div>

      {/* Buscador dentro del catálogo */}
      <AdminSearch
        value={busquedaAnime}
        onChange={setBusquedaAnime}
        placeholder="Filtrar por título..."
        className="max-w-sm"
      />

      {/* Tabla de animes */}
      <div className="rounded-2xl bg-superficie-admin border border-[#1e2338] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-profundo text-slate-400 text-[11px] font-semibold uppercase tracking-wider border-b border-[#1e2338]">
              <tr>
                <th className="px-6 py-4">Serie</th>
                <th className="px-4 py-4">Géneros</th>
                <th className="px-4 py-4">Episodios</th>
                <th className="px-4 py-4">Estado</th>
                <th className="px-4 py-4">Puntaje</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2338]">
              {animesFiltrados.map((a) => (
                <tr key={a._id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-3.5 flex items-center gap-3.5">
                    <AnimeCover
                      anime={a}
                      className="w-10 h-14 rounded-lg bg-profundo shadow-sm flex-shrink-0"
                    />
                    <div>
                      <p className="font-bold text-white text-xs leading-tight">{a.titulo}</p>
                      {a.tituloOriginal && (
                        <p className="text-[11px] text-slate-500 mt-0.5">{a.tituloOriginal}</p>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-3.5 max-w-[220px]">
                    <div className="flex flex-wrap gap-1">
                      {Array.isArray(a.generos) && a.generos.map(g => (
                        <GenreBadge key={g} variant="table">{g}</GenreBadge>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3.5 font-medium text-slate-200">
                    {a.totalEpisodios > 0 ? `${a.totalEpisodios} eps` : 'Continuo'}
                  </td>

                  <td className="px-4 py-3.5 text-slate-400">
                    {a.estadoEmision}
                  </td>

                  <td className="px-4 py-3.5 font-bold">
                    <RatingDisplay value={a.calificacionPromedio || 0} />
                  </td>

                  <td className="px-6 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => openPatchModal(a)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#181a2b] hover:bg-amber-400 hover:text-slate-950 text-amber-300 text-[11px] font-semibold transition-colors cursor-pointer border border-amber-400/30"
                        title="Anexar géneros"
                      >
                        +Género
                      </button>

                      <button
                        onClick={() => handleOpenEdit(a)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1e2338] transition-colors cursor-pointer"
                        title="Editar serie"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteAnime(a._id, a.titulo)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition-colors cursor-pointer"
                        title="Eliminar serie"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {animesFiltrados.length === 0 && !loadingAnimes && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-500 text-xs">
                    No se encontraron series en el catálogo.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
