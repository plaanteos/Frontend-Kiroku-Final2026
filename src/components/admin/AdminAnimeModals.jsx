import React from 'react';
import AnimeFormModal from './AnimeFormModal';
import GenerosPatchModal from './GenerosPatchModal';

export default function AdminAnimeModals({ state, generos }) {
  const {
    patchModalAnime, setPatchModalAnime, patchGenerosSeleccionados, togglePatchGenero,
    handlePatchGeneros, isAnimeModalOpen, setIsAnimeModalOpen, editingAnimeId,
    animeForm, setAnimeForm, toggleGeneroSeleccionado, handleSaveAnime,
  } = state;

  return (
    <>
      <GenerosPatchModal
        anime={patchModalAnime}
        generos={generos}
        selectedGeneros={patchGenerosSeleccionados}
        onToggleGenero={togglePatchGenero}
        onClose={() => setPatchModalAnime(null)}
        onSubmit={handlePatchGeneros}
      />
      <AnimeFormModal
        isOpen={isAnimeModalOpen}
        isEditing={Boolean(editingAnimeId)}
        animeForm={animeForm}
        setAnimeForm={setAnimeForm}
        generos={generos}
        onToggleGenero={toggleGeneroSeleccionado}
        onClose={() => setIsAnimeModalOpen(false)}
        onSubmit={handleSaveAnime}
      />
    </>
  );
}
