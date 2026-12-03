import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Toast from './components/common/Toast';
import RouteGuard from './components/common/RouteGuard';

import DashboardView from './views/DashboardView';
import CatalogView from './views/CatalogView';
import LibraryView from './views/LibraryView';
import ReviewsView from './views/ReviewsView';
import ProfileView from './views/ProfileView';
import AdminView from './views/AdminView';
import NotFoundView from './views/NotFoundView';
import FichatecnicaView from './views/FichatecnicaView';

import useNavigation from './hooks/useNavigation';
import useToast from './hooks/useToast';
import useLibrary from './hooks/useLibrary';
import useSession from './hooks/useSession';

export default function App() {
  const { currentPath, activeNav, animeId, targetReviewAnimeId, navigate: handleNavChange } = useNavigation();
  const { toastMessage, showToast } = useToast();
  const { libraryMap, cargarBiblioteca, clearLibrary, addToLibrary } = useLibrary(showToast);
  const { user, updateUser, logout: handleLogout } = useSession({
    cargarBiblioteca, clearLibrary, navigate: handleNavChange, showToast,
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleOpenDetail = (anime) => {
    if (!anime?._id) {
      showToast('No se pudo abrir la ficha técnica de este anime.');
      return;
    }
    handleNavChange('fichatecnica', anime._id);
  };

  return (
    <div className="app-background min-h-screen flex bg-fondo text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeNav={activeNav}
        onNavChange={handleNavChange}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          onNavChange={handleNavChange}
          user={user}
        />

        <main className="flex-1 px-4 sm:px-6 md:px-8 py-5 md:py-7 flex flex-col max-w-7xl w-full mx-auto">
          {activeNav === 'dashboard' && (
            <DashboardView
              user={user}
              onShowToast={showToast}
              onOpenDetail={handleOpenDetail}
            />
          )}

          {activeNav === 'catalogo' && (
            <CatalogView
              libraryMap={libraryMap}
              onAddToLibrary={addToLibrary}
              onShowToast={showToast}
              onOpenDetail={handleOpenDetail}
            />
          )}

          {activeNav === 'fichatecnica' && (
            <FichatecnicaView
              animeId={animeId}
              isAlreadyInLibrary={!!libraryMap[String(animeId)]}
              onAddToLibrary={addToLibrary}
              onNavigate={handleNavChange}
              onShowToast={showToast}
            />
          )}

          {activeNav === 'biblioteca' && (
            <LibraryView
              onShowToast={showToast}
              onOpenReviewModal={(animeId) => handleNavChange('resenas', animeId)}
              onLibraryChange={cargarBiblioteca}
              onNavigate={handleNavChange}
            />
          )}

          {activeNav === 'resenas' && (
            <ReviewsView
              user={user}
              onShowToast={showToast}
              initialAnimeId={targetReviewAnimeId}
            />
          )}

          {activeNav === 'perfil' && (
            <ProfileView
              user={user}
              onUserUpdate={updateUser}
              onShowToast={showToast}
              onLogout={handleLogout}
            />
          )}

          {activeNav === 'admin' && (
            <RouteGuard
              user={user}
              requiredRole="ADMIN"
              onRedirect={() => handleNavChange('catalogo')}
            >
              <AdminView onShowToast={showToast} />
            </RouteGuard>
          )}

          {activeNav === '404' && (
            <NotFoundView
              pathname={currentPath}
              onGoHome={() => handleNavChange('catalogo')}
            />
          )}

          {/* Footer institucional */}
          <Footer />
        </main>
      </div>

      {/* Notificación flotante Toast */}
      <Toast message={toastMessage} />
    </div>
  );
}
