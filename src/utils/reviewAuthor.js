export function sameUserId(firstId, secondId) {
  return firstId != null && firstId !== '' && secondId != null && secondId !== '' &&
    String(firstId) === String(secondId);
}

export function sameReviewAuthor(author, user) {
  return sameUserId(author._id, user?.id) ||
    Boolean(author.nombre && author.nombre === user?.name);
}

export function isAdminReviewAuthor(author, user) {
  return author.rol === 'ADMIN' ||
    Boolean(author.nombre?.toLowerCase().includes('admin')) ||
    (user?.rol === 'ADMIN' && sameReviewAuthor(author, user));
}
