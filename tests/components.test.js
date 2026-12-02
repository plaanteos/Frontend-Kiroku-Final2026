import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { isAdminReviewAuthor, sameReviewAuthor, sameUserId } from '../src/utils/reviewAuthor.js';
import matchesSearch from '../src/utils/matchesSearch.js';

let server;
let AnimeCover;
let UserAvatar;
let AdminBadge;
let Modal;
let RankingList;
let RefreshButton;
let AnimeDetailModal;
let AnimeFormModal;
let GenerosPatchModal;
let AdminHeader;
let AdminView;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  ({ default: AnimeCover } = await server.ssrLoadModule('/src/components/anime/AnimeCover.jsx'));
  ({ default: UserAvatar } = await server.ssrLoadModule('/src/components/common/UserAvatar.jsx'));
  ({ default: AdminBadge } = await server.ssrLoadModule('/src/components/common/AdminBadge.jsx'));
  ({ default: Modal } = await server.ssrLoadModule('/src/components/common/Modal.jsx'));
  ({ default: RankingList } = await server.ssrLoadModule('/src/components/anime/RankingList.jsx'));
  ({ default: RefreshButton } = await server.ssrLoadModule('/src/components/common/RefreshButton.jsx'));
  ({ default: AnimeDetailModal } = await server.ssrLoadModule('/src/components/anime/AnimeDetailModal.jsx'));
  ({ default: AnimeFormModal } = await server.ssrLoadModule('/src/components/admin/AnimeFormModal.jsx'));
  ({ default: GenerosPatchModal } = await server.ssrLoadModule('/src/components/admin/GenerosPatchModal.jsx'));
  ({ default: AdminHeader } = await server.ssrLoadModule('/src/components/admin/AdminHeader.jsx'));
  ({ default: AdminView } = await server.ssrLoadModule('/src/views/AdminView.jsx'));
});

after(async () => {
  if (server) await server.close();
});

test('la portada usa la alternativa solicitada y evita repetir errores', () => {
  const anime = { titulo: 'Serie', imagenPortada: 'https://example.test/cover.png' };
  const image = AnimeCover({ anime, placeholderSize: '300x450' });
  const target = { src: anime.imagenPortada, style: {} };

  image.props.onError({ currentTarget: target });
  assert.equal(target.src, 'https://placehold.co/300x450/121422/a855f7?text=Sin+Portada');
  image.props.onError({ currentTarget: target });
  assert.equal(target.style.display, 'none');

  const hidden = { src: anime.imagenPortada, style: {} };
  AnimeCover({ anime, hideOnError: true }).props.onError({ currentTarget: hidden });
  assert.equal(hidden.style.display, 'none');
});

test('las portadas comparten su clase visual y mantienen las clases propias', () => {
  const image = AnimeCover({ anime: { titulo: 'Serie' }, className: 'w-12 rounded-xl' });
  assert.equal(image.props.className, 'anime-cover w-12 rounded-xl');
});

test('el avatar mantiene las variantes de imagen e iniciales y la insignia de administrador', () => {
  const initials = renderToStaticMarkup(React.createElement(UserAvatar, {
    name: 'Ana', isAdmin: true, variant: 'compact',
  }));
  assert.match(initials, /AN/);
  assert.match(initials, /bg-amber-400/);

  const image = renderToStaticMarkup(React.createElement(UserAvatar, {
    src: 'https://example.test/avatar.png', name: 'Ana', variant: 'review',
  }));
  assert.match(image, /avatar\.png/);
  assert.match(image, /alt="Ana"/);
  assert.match(renderToStaticMarkup(React.createElement(AdminBadge, { variant: 'profile' })), /Admin/);
});

test('el modal cierra desde el fondo y no desde su contenido', () => {
  let closed = 0;
  let stopped = 0;
  const modal = Modal({ children: 'Contenido', onBackdropClick: () => { closed += 1; } });
  modal.props.children.props.onClick({ stopPropagation: () => { stopped += 1; } });
  assert.equal(stopped, 1);
  assert.equal(closed, 0);
  modal.props.onClick();
  assert.equal(closed, 1);
  assert.equal(Modal({ children: 'Contenido' }).props.onClick, undefined);
});

test('el ranking presenta sus datos o mensaje vacío y abre el anime correcto', () => {
  const anime = { _id: '1', titulo: 'Serie', calificacionPromedio: 8 };
  let selected;
  const props = {
    title: 'Ranking',
    description: 'Descripción',
    items: [anime],
    emptyMessage: 'Sin resultados',
    onOpenDetail: (item) => { selected = item; },
    renderValue: (item) => item.calificacionPromedio,
  };
  const tree = RankingList(props);
  tree.props.children[1].props.children[0].props.onClick();
  assert.equal(selected, anime);
  assert.match(renderToStaticMarkup(React.createElement(RankingList, props)), /Serie/);
  assert.match(renderToStaticMarkup(React.createElement(RankingList, { ...props, items: [] })), /Sin resultados/);
});

test('el botón de actualización respeta la carga y la acción', () => {
  let calls = 0;
  const button = RefreshButton({ onClick: () => { calls += 1; }, loading: true, disabled: true });
  assert.equal(button.props.disabled, true);
  assert.match(button.props.children[0].props.className, /animate-spin/);
  button.props.onClick();
  assert.equal(calls, 1);
});

test('los tres modales conservan sus contenidos y condiciones de apertura', () => {
  const anime = { _id: '1', titulo: 'Serie', generos: ['Acción'] };
  const detail = renderToStaticMarkup(React.createElement(AnimeDetailModal, {
    anime, isOpen: true, reviews: [], onClose: () => {},
  }));
  assert.match(detail, /Serie/);
  assert.match(detail, /Acción/);
  assert.equal(renderToStaticMarkup(React.createElement(AnimeDetailModal, { anime, isOpen: false })), '');

  const form = renderToStaticMarkup(React.createElement(AnimeFormModal, {
    isOpen: true, animeForm: { titulo: '', generos: [] }, generos: [],
  }));
  assert.match(form, /Nueva Serie en Catálogo/);
  assert.equal(renderToStaticMarkup(React.createElement(AnimeFormModal, { isOpen: false })), '');

  const genres = renderToStaticMarkup(React.createElement(GenerosPatchModal, { anime, generos: [] }));
  assert.match(genres, /Sumar géneros/);
  assert.equal(renderToStaticMarkup(React.createElement(GenerosPatchModal, { anime: null })), '');
});

test('la identidad de reseñas no coincide con datos ausentes y acepta IDs equivalentes', () => {
  assert.equal(sameUserId(undefined, undefined), false);
  assert.equal(sameUserId('', ''), false);
  assert.equal(sameUserId(42, '42'), true);
  assert.equal(sameReviewAuthor({}, {}), false);
  assert.equal(sameReviewAuthor({ _id: 42 }, { id: '42' }), true);
  assert.equal(sameReviewAuthor({ nombre: 'Ana' }, { name: 'Ana' }), true);
});

test('la presentación de reseñas reconoce administradores de forma coherente', () => {
  assert.equal(isAdminReviewAuthor({ rol: 'ADMIN' }, null), true);
  assert.equal(isAdminReviewAuthor({ nombre: 'Administrador' }, null), true);
  assert.equal(isAdminReviewAuthor({ _id: 42 }, { id: '42', rol: 'ADMIN' }), true);
  assert.equal(isAdminReviewAuthor({}, { rol: 'ADMIN' }), false);
  assert.equal(isAdminReviewAuthor({ _id: 1 }, { id: 2, rol: 'ADMIN' }), false);
});

test('el filtro compartido busca sin distinguir mayúsculas y admite campos vacíos', () => {
  assert.equal(matchesSearch('  ', null), true);
  assert.equal(matchesSearch('ANA', null, 'ana@example.test'), true);
  assert.equal(matchesSearch('ana', 'Otro', ''), false);
  assert.equal(matchesSearch(' ana ', 'Ana'), false);
});

test('las pestañas de administración notifican la selección y muestran los totales', () => {
  let selected;
  const props = {
    activeTab: 'catalogo',
    onSelectTab: (tab) => { selected = tab; },
    counts: { catalogo: 2, generos: 3, usuarios: 4 },
  };
  const header = AdminHeader(props);
  header.props.children[1].props.children[1].props.onClick();
  assert.equal(selected, 'generos');
  const html = renderToStaticMarkup(React.createElement(AdminHeader, props));
  assert.match(html, /Series \(2\)/);
  assert.match(html, /Géneros \(3\)/);
  assert.match(html, /Usuarios \(4\)/);
});

test('la administración muestra el catálogo inicial y sus acciones', () => {
  const html = renderToStaticMarkup(React.createElement(AdminView, { onShowToast: () => {} }));
  assert.match(html, /Panel de Administración/);
  assert.match(html, /Crear Serie/);
  assert.match(html, /Importar MAL/);
});
