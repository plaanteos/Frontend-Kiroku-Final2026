import React from 'react';
import { Plus, Trash2, RefreshCw, Check, X, AlertTriangle } from 'lucide-react';
import RefreshButton from '../common/RefreshButton';

export default function AdminGenresPanel({ state }) {
  const {
    generos, loadingGeneros, nuevoGeneroNombre, setNuevoGeneroNombre, creandoGenero,
    errorGenero, setErrorGenero, generoEnEdicion, setGeneroEnEdicion, nombreEditado,
    setNombreEditado, cargarGeneros, handleCrearGenero, handleRenombrarGenero, handleEliminarGenero,
  } = state;

  return (
    <div className="flex flex-col gap-6">
      {/* Formulario limpio para dar de alta géneros */}
      <div className="p-6 rounded-2xl bg-superficie-admin border border-[#1e2338] flex flex-col gap-4">
        <div>
          <h2 className="text-sm font-bold text-white">Nuevo Género</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Los animes del catálogo solo podrán asociarse a géneros dados de alta aquí.
          </p>
        </div>

        <form onSubmit={handleCrearGenero} className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            required
            value={nuevoGeneroNombre}
            onChange={(e) => setNuevoGeneroNombre(e.target.value)}
            placeholder="Nombre oficial (ej: Isekai, Cyberpunk, Mecha)..."
            className="bg-profundo border border-[#23273e] focus:border-amber-400 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none flex-1 min-w-[260px] transition-colors"
          />
          <button
            type="submit"
            disabled={creandoGenero}
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer shadow-md"
          >
            {creandoGenero ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            <span>Crear Género</span>
          </button>
        </form>

        {errorGenero && (
          <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{errorGenero}</span>
          </div>
        )}
      </div>

      {/* Lista de géneros con diseño editorial */}
      <div className="rounded-2xl bg-superficie-admin border border-[#1e2338] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#1e2338] flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300">
            Géneros registrados ({generos.length})
          </span>
          <RefreshButton
            onClick={cargarGeneros}
            loading={loadingGeneros}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            Refrescar
          </RefreshButton>
        </div>

        <div className="divide-y divide-[#1e2338]">
          {generos.map((g) => (
            <div key={g._id} className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
              {generoEnEdicion?._id === g._id ? (
                <div className="flex items-center gap-2 flex-1 max-w-sm">
                  <input
                    type="text"
                    value={nombreEditado}
                    onChange={(e) => setNombreEditado(e.target.value)}
                    className="bg-profundo border border-amber-400 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none w-full"
                    autoFocus
                  />
                  <button
                    onClick={() => handleRenombrarGenero(g._id)}
                    className="p-1.5 rounded-lg bg-lime-400 text-slate-950 hover:bg-lime-300 cursor-pointer"
                    title="Guardar nombre"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setGeneroEnEdicion(null)}
                    className="p-1.5 rounded-lg bg-[#1e2338] text-slate-300 hover:text-white cursor-pointer"
                    title="Cancelar"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-white">{g.nombre}</span>
                  <span className="text-[10px] text-slate-500 font-mono">ID: {g._id}</span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setGeneroEnEdicion(g);
                    setNombreEditado(g.nombre);
                    setErrorGenero('');
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-[#1e2338] transition-colors cursor-pointer"
                >
                  Renombrar
                </button>

                <button
                  onClick={() => handleEliminarGenero(g)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition-colors cursor-pointer"
                  title="Eliminar género"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {generos.length === 0 && !loadingGeneros && (
            <p className="p-8 text-center text-xs text-slate-500">
              No hay géneros creados en el catálogo.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
