import React from 'react';

export default function AdminHeader({ activeTab, onSelectTab, counts }) {
  const tabs = [
    { id: 'catalogo', label: 'Series' },
    { id: 'generos', label: 'Géneros' },
    { id: 'usuarios', label: 'Usuarios' },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1b1f33] pb-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[11px] font-semibold tracking-wider text-amber-400/90 uppercase font-mono">
            Consola de Gestión
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Panel de Administración
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Administración central del catálogo de series, taxonomía de géneros y usuarios.
        </p>
      </div>

      <div className="flex items-center p-1 rounded-xl bg-superficie-admin border border-[#1e2338]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === tab.id
                ? tab.id === 'generos'
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30 shadow-sm font-semibold'
                  : 'bg-[#1e2238] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label} ({counts[tab.id]})
          </button>
        ))}
      </div>
    </div>
  );
}
