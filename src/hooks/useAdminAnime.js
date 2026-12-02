import { useEffect, useState } from 'react';
import { kirokuApi } from '../services/api';
import matchesSearch from '../utils/matchesSearch';

function createAnimeForm(generos = []) {
  return {
    titulo: '',
    tituloOriginal: '',
    sinopsis: '',
    generos: generos.length > 0 ? [generos[0].nombre] : [],
    totalEpisodios: 12,
    estadoEmision: 'Finalizado',
    imagenPortada: 'https://placehold.co/300x450/121422/a855f7?text=Portada',
    anioEstreno: 2024,
  };
}

function toggleSelection(items, value) {
  return items.includes(value) ? items.filter((item) => item !== value) : [...items, value];
}

export default function useAdminAnime({ generos, cargarGeneros, onShowToast }) {
  const [animes, setAnimes] = useState([]);
  const [loadingAnimes, setLoadingAnimes] = useState(false);
  const [busquedaAnime, setBusquedaAnime] = useState('');
  const [importQuery, setImportQuery] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [isAnimeModalOpen, setIsAnimeModalOpen] = useState(false);
  const [editingAnimeId, setEditingAnimeId] = useState(null);
  const [patchModalAnime, setPatchModalAnime] = useState(null);
  const [patchGenerosSeleccionados, setPatchGenerosSeleccionados] = useState([]);
  const [animeForm, setAnimeForm] = useState(() => createAnimeForm());

  const cargarAnimes = async () => {
    setLoadingAnimes(true);
    try {
      const res = await kirokuApi.getAnimes('limite=100');
      setAnimes(Array.isArray(res?.animes) ? res.animes : []);
    } catch (err) {
      console.warn('Error al cargar animes en Admin:', err.message);
    } finally {
      setLoadingAnimes(false);
    }
  };

  useEffect(() => {
    cargarAnimes();
  }, []);

  const handleOpenCreate = () => {
    setEditingAnimeId(null);
    setAnimeForm(createAnimeForm(generos));
    setIsAnimeModalOpen(true);
  };

  const handleOpenEdit = (anime) => {
    setEditingAnimeId(anime._id);
    setAnimeForm({
      titulo: anime.titulo,
      tituloOriginal: anime.tituloOriginal || '',
      sinopsis: anime.sinopsis,
      generos: Array.isArray(anime.generos) ? [...anime.generos] : [],
      totalEpisodios: anime.totalEpisodios || 0,
      estadoEmision: anime.estadoEmision || 'Finalizado',
      imagenPortada: anime.imagenPortada || '',
      anioEstreno: anime.anioEstreno || 2024,
    });
    setIsAnimeModalOpen(true);
  };

  const toggleGeneroSeleccionado = (nombre) => {
    setAnimeForm((prev) => ({ ...prev, generos: toggleSelection(prev.generos, nombre) }));
  };

  const handleSaveAnime = async (e) => {
    e.preventDefault();
    if (!animeForm.generos || animeForm.generos.length === 0) {
      if (onShowToast) onShowToast('Selecciona al menos un género.');
      return;
    }
    const payload = {
      ...animeForm,
      totalEpisodios: Number(animeForm.totalEpisodios),
      anioEstreno: Number(animeForm.anioEstreno),
    };
    try {
      if (editingAnimeId) {
        await kirokuApi.actualizarAnime(editingAnimeId, payload);
        if (onShowToast) onShowToast('Anime actualizado');
      } else {
        await kirokuApi.crearAnime(payload);
        if (onShowToast) onShowToast('Anime creado');
      }
      setIsAnimeModalOpen(false);
      setEditingAnimeId(null);
      cargarAnimes();
    } catch (err) {
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    }
  };

  const openPatchModal = (anime) => {
    setPatchModalAnime(anime);
    setPatchGenerosSeleccionados([]);
  };

  const togglePatchGenero = (nombre) => {
    setPatchGenerosSeleccionados((prev) => toggleSelection(prev, nombre));
  };

  const handlePatchGeneros = async (e) => {
    e.preventDefault();
    if (!patchModalAnime || patchGenerosSeleccionados.length === 0) return;
    try {
      const res = await kirokuApi.agregarGenerosAnime(patchModalAnime._id, patchGenerosSeleccionados);
      if (onShowToast) onShowToast(res?.mensaje || 'Géneros agregados');
      setPatchModalAnime(null);
      setPatchGenerosSeleccionados([]);
      cargarAnimes();
    } catch (err) {
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    }
  };

  const handleDeleteAnime = async (id, titulo) => {
    if (!window.confirm(`¿Eliminar definitivamente "${titulo}" del catálogo?`)) return;
    try {
      await kirokuApi.eliminarAnime(id);
      if (onShowToast) onShowToast(`"${titulo}" eliminado`);
      setAnimes((prev) => prev.filter((anime) => anime._id !== id));
    } catch (err) {
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    }
  };

  const handleImport = async (e) => {
    e.preventDefault();
    if (!importQuery.trim()) return;
    setIsImporting(true);
    try {
      const res = await kirokuApi.importarExterno(importQuery);
      if (onShowToast) onShowToast(`Anime importado: "${res?.anime?.titulo || importQuery}"`);
      setImportQuery('');
      cargarAnimes();
      cargarGeneros();
    } catch (err) {
      if (onShowToast) onShowToast(`Error de importación: ${err.message}`);
    } finally {
      setIsImporting(false);
    }
  };

  const animesFiltrados = animes.filter((anime) => matchesSearch(busquedaAnime, anime.titulo));

  return {
    animes, loadingAnimes, busquedaAnime, setBusquedaAnime, importQuery, setImportQuery,
    isImporting, isAnimeModalOpen, setIsAnimeModalOpen, editingAnimeId,
    patchModalAnime, setPatchModalAnime, patchGenerosSeleccionados, animeForm, setAnimeForm,
    cargarAnimes, handleOpenCreate, handleOpenEdit, handleSaveAnime, handleDeleteAnime,
    handleImport, openPatchModal, togglePatchGenero, handlePatchGeneros,
    toggleGeneroSeleccionado, animesFiltrados,
  };
}
