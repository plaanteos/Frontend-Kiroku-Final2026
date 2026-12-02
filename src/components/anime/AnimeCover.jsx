import React from 'react';

export default function AnimeCover({
  anime,
  className = '',
  placeholderSize = '100x140',
  hideOnError = false,
  referrerPolicy = 'no-referrer',
  ...imageProps
}) {
  const placeholder = `https://placehold.co/${placeholderSize}/121422/a855f7?text=Sin+Portada`;

  const handleError = (event) => {
    const image = event.currentTarget;
    if (hideOnError || image.src === placeholder) {
      image.style.display = 'none';
      console.warn('No se pudo cargar la portada:', anime.titulo);
      return;
    }
    image.src = placeholder;
  };

  return (
    <img
      {...imageProps}
      src={anime.imagenPortada}
      alt={anime.titulo}
      className={`anime-cover ${className}`}
      referrerPolicy={referrerPolicy}
      onError={handleError}
    />
  );
}
