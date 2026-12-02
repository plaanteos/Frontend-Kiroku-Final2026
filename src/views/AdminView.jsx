import React, { useState } from 'react';
import useAdminGenres from '../hooks/useAdminGenres';
import useAdminAnime from '../hooks/useAdminAnime';
import useAdminUsers from '../hooks/useAdminUsers';
import AdminGenresPanel from '../components/admin/AdminGenresPanel';
import AdminAnimePanel from '../components/admin/AdminAnimePanel';
import AdminUsersPanel from '../components/admin/AdminUsersPanel';
import AdminAnimeModals from '../components/admin/AdminAnimeModals';
import AdminHeader from '../components/admin/AdminHeader';

export default function AdminView({ onShowToast }) {
  const [activeTab, setActiveTab] = useState('catalogo');
  const genres = useAdminGenres(onShowToast);
  const anime = useAdminAnime({ generos: genres.generos, cargarGeneros: genres.cargarGeneros, onShowToast });
  const users = useAdminUsers(onShowToast);
  const selectTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'catalogo') anime.cargarAnimes();
    if (tab === 'generos') genres.cargarGeneros();
    if (tab === 'usuarios') users.cargarUsuarios();
  };

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto w-full">
      <AdminHeader
        activeTab={activeTab}
        onSelectTab={selectTab}
        counts={{ catalogo: anime.animes.length, generos: genres.generos.length, usuarios: users.usuarios.length }}
      />

      {activeTab === 'generos' && <AdminGenresPanel state={genres} />}
      {activeTab === 'catalogo' && <AdminAnimePanel state={anime} />}
      {activeTab === 'usuarios' && <AdminUsersPanel state={users} />}
      <AdminAnimeModals state={anime} generos={genres.generos} />
    </div>
  );
}
