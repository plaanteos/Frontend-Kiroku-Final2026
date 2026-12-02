import { useCallback, useEffect, useState } from 'react';
import { kirokuApi } from '../services/api';

const guestUser = {
  id: null,
  name: 'Invitado',
  initials: 'IN',
  rol: 'Sin login',
  email: '',
  avatar: '',
};

export default function useSession({ cargarBiblioteca, clearLibrary, navigate, showToast }) {
  const [user, setUser] = useState(guestUser);

  const logout = useCallback(() => {
    localStorage.removeItem('kiroku_token');
    localStorage.removeItem('kiroku_user_avatar');
    clearLibrary();
    setUser(guestUser);
    showToast('Sesión cerrada correctamente.');
    navigate('catalogo');
  }, [clearLibrary, navigate, showToast]);

  const updateUser = useCallback((updated) => {
    setUser((prev) => ({ ...prev, ...updated }));
    if (updated.avatar) {
      localStorage.setItem('kiroku_user_avatar', updated.avatar);
    }
    cargarBiblioteca();
  }, [cargarBiblioteca]);

  useEffect(() => {
    const token = localStorage.getItem('kiroku_token');
    const cachedAvatar = localStorage.getItem('kiroku_user_avatar') || '';
    if (token) {
      kirokuApi.getMiPerfil()
        .then((res) => {
          if (res?.usuario) {
            const u = res.usuario;
            const userAvatar = u.avatar || cachedAvatar;
            setUser({
              id: u._id,
              name: u.nombre,
              initials: u.nombre.substring(0, 2).toUpperCase(),
              rol: u.rol || 'STD',
              email: u.email,
              avatar: userAvatar,
            });
            if (userAvatar) localStorage.setItem('kiroku_user_avatar', userAvatar);
          }
        })
        .catch((err) => {
          console.warn('Error al recuperar la sesión:', err.message);
          localStorage.removeItem('kiroku_token');
          localStorage.removeItem('kiroku_user_avatar');
        });
      cargarBiblioteca();
    }

    const handleUnauthorized = () => {
      logout();
      showToast('Tu sesión ha expirado o no es válida. Por favor inicia sesión nuevamente.');
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [cargarBiblioteca, logout, showToast]);

  return { user, updateUser, logout };
}
