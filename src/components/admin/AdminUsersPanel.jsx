import React from 'react';
import { Trash2, Search, Crown, AlertTriangle } from 'lucide-react';
import UserAvatar from '../common/UserAvatar';
import AdminBadge from '../common/AdminBadge';
import RefreshButton from '../common/RefreshButton';

export default function AdminUsersPanel({ state }) {
  const {
    usuarios, loadingUsers, busquedaUsuario, setBusquedaUsuario, errorUsuario,
    cargarUsuarios, handleToggleRol, handleDeleteUser, usuariosFiltrados,
  } = state;

  return (
    <div className="flex flex-col gap-6">
      {/* Métricas limpias sin cajas anidadas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-superficie-admin border border-[#1e2338] flex flex-col justify-between gap-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Registrados
          </span>
          <span className="text-2xl font-bold text-white">{usuarios.length}</span>
        </div>

        <div className="p-5 rounded-2xl bg-superficie-admin border border-[#1e2338] flex flex-col justify-between gap-1">
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Crown className="w-3.5 h-3.5" />
            <span>Administradores</span>
          </span>
          <span className="text-2xl font-bold text-amber-400">
            {usuarios.filter(u => u.rol === 'ADMIN').length}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-superficie-admin border border-[#1e2338] flex flex-col justify-between gap-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Usuarios Estándar
          </span>
          <span className="text-2xl font-bold text-slate-300">
            {usuarios.filter(u => u.rol !== 'ADMIN').length}
          </span>
        </div>
      </div>

      {/* Barra de búsqueda de usuarios */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center bg-superficie-admin border border-[#1e2338] rounded-xl px-4 py-2.5 text-xs text-white w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            value={busquedaUsuario}
            onChange={(e) => setBusquedaUsuario(e.target.value)}
            placeholder="Buscar por nombre o correo..."
            className="bg-transparent border-none text-white focus:outline-none w-full placeholder-slate-500"
          />
        </div>

        <RefreshButton
          onClick={cargarUsuarios}
          loading={loadingUsers}
          disabled={loadingUsers}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-superficie-admin border border-transparent hover:border-[#1e2338] transition-colors cursor-pointer flex items-center gap-2"
        >
          Actualizar lista
        </RefreshButton>
      </div>

      {errorUsuario && (
        <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span>{errorUsuario}</span>
        </div>
      )}

      {/* Tabla de usuarios */}
      <div className="rounded-2xl bg-superficie-admin border border-[#1e2338] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-profundo text-slate-400 text-[11px] font-semibold uppercase tracking-wider border-b border-[#1e2338]">
              <tr>
                <th className="px-6 py-4">Usuario</th>
                <th className="px-4 py-4">Rol</th>
                <th className="px-4 py-4">Registro</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2338]">
              {usuariosFiltrados.map((u) => {
                const esAdmin = u.rol === 'ADMIN';
                return (
                  <tr key={u._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-3.5 flex items-center gap-3.5">
                      <UserAvatar src={u.avatar} name={u.nombre} isAdmin={esAdmin} variant="admin" />
                      <div>
                        <p className="font-bold text-white text-xs">{u.nombre}</p>
                        <p className="text-slate-400 text-[11px]">{u.email}</p>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      {esAdmin ? (
                        <AdminBadge variant="table" />
                      ) : (
                        <span className="text-slate-400 text-xs">Estándar</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 text-slate-400 text-[11px]">
                      {u.fechaRegistro ? new Date(u.fechaRegistro).toLocaleDateString() : '—'}
                    </td>

                    <td className="px-6 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleToggleRol(u)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            esAdmin
                              ? 'text-slate-400 hover:text-white hover:bg-[#1e2338]'
                              : 'bg-amber-400/10 hover:bg-amber-400 hover:text-slate-950 text-amber-300 border border-amber-400/30'
                          }`}
                        >
                          {esAdmin ? 'Degradar a STD' : 'Hacer Admin'}
                        </button>

                        <button
                          onClick={() => handleDeleteUser(u)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition-colors cursor-pointer"
                          title="Eliminar usuario"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
