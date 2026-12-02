import { useEffect, useState } from 'react';
import { generosService } from '../services/api';

export default function useAdminGenres(onShowToast) {
  const [generos, setGeneros] = useState([]);
  const [loadingGeneros, setLoadingGeneros] = useState(false);
  const [nuevoGeneroNombre, setNuevoGeneroNombre] = useState('');
  const [creandoGenero, setCreandoGenero] = useState(false);
  const [errorGenero, setErrorGenero] = useState('');
  const [generoEnEdicion, setGeneroEnEdicion] = useState(null);
  const [nombreEditado, setNombreEditado] = useState('');

  const cargarGeneros = async () => {
    setLoadingGeneros(true);
    setErrorGenero('');
    try {
      const res = await generosService.obtenerGeneros();
      setGeneros(Array.isArray(res?.generos) ? res.generos : []);
    } catch (err) {
      setErrorGenero(err.message || 'Error al cargar géneros');
    } finally {
      setLoadingGeneros(false);
    }
  };

  useEffect(() => {
    cargarGeneros();
  }, []);

  const handleCrearGenero = async (e) => {
    e.preventDefault();
    if (!nuevoGeneroNombre.trim()) return;
    setCreandoGenero(true);
    setErrorGenero('');
    try {
      const res = await generosService.crearGenero(nuevoGeneroNombre);
      if (onShowToast) onShowToast(res?.mensaje || 'Género creado correctamente');
      setNuevoGeneroNombre('');
      cargarGeneros();
    } catch (err) {
      setErrorGenero(err.message);
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    } finally {
      setCreandoGenero(false);
    }
  };

  const handleRenombrarGenero = async (id) => {
    if (!nombreEditado.trim()) return;
    setErrorGenero('');
    try {
      const res = await generosService.actualizarGenero(id, nombreEditado);
      if (onShowToast) onShowToast(res?.mensaje || 'Género actualizado');
      setGeneroEnEdicion(null);
      setNombreEditado('');
      cargarGeneros();
    } catch (err) {
      setErrorGenero(err.message);
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    }
  };

  const handleEliminarGenero = async (genero) => {
    if (!window.confirm(`¿Seguro que deseas eliminar el género '${genero.nombre}'?`)) return;
    setErrorGenero('');
    try {
      await generosService.eliminarGenero(genero._id);
      if (onShowToast) onShowToast(`Género '${genero.nombre}' eliminado`);
      cargarGeneros();
    } catch (err) {
      setErrorGenero(err.message);
      if (onShowToast) onShowToast(`No se pudo eliminar: ${err.message}`);
    }
  };

  return {
    generos, loadingGeneros, nuevoGeneroNombre, setNuevoGeneroNombre, creandoGenero,
    errorGenero, setErrorGenero, generoEnEdicion, setGeneroEnEdicion, nombreEditado,
    setNombreEditado, cargarGeneros, handleCrearGenero, handleRenombrarGenero, handleEliminarGenero,
  };
}
