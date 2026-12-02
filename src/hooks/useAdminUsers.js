import { useEffect, useState } from 'react';
import { kirokuApi } from '../services/api';
import matchesSearch from '../utils/matchesSearch';

export default function useAdminUsers(onShowToast) {
  const [usuarios, setUsuarios] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [busquedaUsuario, setBusquedaUsuario] = useState('');
  const [errorUsuario, setErrorUsuario] = useState('');

  const cargarUsuarios = async () => {
    setLoadingUsers(true);
    setErrorUsuario('');
    try {
      const res = await kirokuApi.getUsuarios();
      const userList = Array.isArray(res) ? res : Array.isArray(res?.usuarios) ? res.usuarios : [];
      setUsuarios(userList);
    } catch (err) {
      setErrorUsuario(err.message || 'Error al cargar usuarios.');
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const handleToggleRol = async (usuario) => {
    const nuevoRol = usuario.rol === 'ADMIN' ? 'STD' : 'ADMIN';
    if (!window.confirm(`¿Cambiar rol de ${usuario.nombre} a ${nuevoRol}?`)) return;
    try {
      await kirokuApi.cambiarRolUsuario(usuario._id, nuevoRol);
      if (onShowToast) onShowToast(`Rol actualizado a ${nuevoRol}`);
      cargarUsuarios();
    } catch (err) {
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    }
  };

  const handleDeleteUser = async (usuario) => {
    if (!window.confirm(`¿Eliminar la cuenta de ${usuario.nombre}?`)) return;
    try {
      await kirokuApi.eliminarUsuario(usuario._id);
      if (onShowToast) onShowToast('Usuario eliminado');
      cargarUsuarios();
    } catch (err) {
      if (onShowToast) onShowToast(`Error: ${err.message}`);
    }
  };

  const usuariosFiltrados = usuarios.filter((usuario) =>
    matchesSearch(busquedaUsuario, usuario.nombre, usuario.email)
  );

  return {
    usuarios, loadingUsers, busquedaUsuario, setBusquedaUsuario, errorUsuario,
    cargarUsuarios, handleToggleRol, handleDeleteUser, usuariosFiltrados,
  };
}
