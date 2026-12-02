import React from 'react';

const styles = {
  review: {
    image: 'w-10 h-10 rounded-full object-cover shadow-md',
    imageAdmin: 'border-2 border-amber-400 ring-2 ring-amber-400/20',
    imageStandard: 'border border-purple-500/40',
    fallback: 'w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs',
    fallbackAdmin: 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30',
    fallbackStandard: 'bg-purple-900/60 border border-purple-500/40 text-purple-200',
  },
  compact: {
    image: 'w-6 h-6 rounded-full object-cover',
    imageAdmin: 'border-2 border-amber-400',
    imageStandard: 'border border-purple-500/40',
    fallback: 'w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px]',
    fallbackAdmin: 'bg-amber-400 text-slate-950 font-black',
    fallbackStandard: 'bg-purple-900 text-purple-200',
  },
  admin: {
    image: 'w-9 h-9 rounded-full object-cover border border-purple-500/40 shadow-sm',
    imageAdmin: '',
    imageStandard: '',
    fallback: 'w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs',
    fallbackAdmin: 'bg-amber-400 text-slate-950',
    fallbackStandard: 'bg-purple-900/60 text-purple-200',
  },
};

export default function UserAvatar({ src, name, isAdmin = false, variant = 'review', referrerPolicy }) {
  const style = styles[variant];

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Avatar'}
        referrerPolicy={referrerPolicy}
        className={`${style.image} ${isAdmin ? style.imageAdmin : style.imageStandard}`}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
          console.warn('No se pudo cargar el avatar:', name || 'usuario');
        }}
      />
    );
  }

  return (
    <div className={`${style.fallback} ${isAdmin ? style.fallbackAdmin : style.fallbackStandard}`}>
      {(name || 'U').substring(0, 2).toUpperCase()}
    </div>
  );
}
