import React from 'react';
import RatingDisplay from './RatingDisplay';

export default function RatingInput({ value, onChange, editing = false }) {
  return (
    <>
      <div className="flex items-center justify-between text-xs">
        <span className={editing ? 'text-slate-300' : 'font-semibold text-slate-300'}>
          {editing ? 'Modificar Calificación:' : 'Calificación (1 al 10):'}
        </span>
        <RatingDisplay
          value={value}
          max={10}
          icon={!editing}
          iconClassName="w-3.5 h-3.5"
          className={editing ? 'font-bold' : 'font-black text-sm'}
        />
      </div>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full accent-purple-500${editing ? '' : ' cursor-pointer'}`}
      />
    </>
  );
}
