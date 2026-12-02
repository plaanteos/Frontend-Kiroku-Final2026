import React from 'react';

export default function BrandLogo({ compact = false }) {
  return (
    <>
      <img
        src="/kiroku_logo.png"
        alt={compact ? 'Kiroku' : 'Kiroku Logo'}
        className={compact
          ? 'w-8 h-8 rounded-xl object-contain shadow-md shadow-purple-900/40 group-hover:scale-105 transition-transform'
          : 'w-9 h-9 rounded-xl object-contain shadow-lg shadow-purple-900/40 group-hover:scale-105 transition-transform'}
      />
      <span className="text-xl font-bold tracking-tight text-white font-sans group-hover:text-purple-300 transition-colors">
        kiroku
      </span>
    </>
  );
}
