import React from 'react';
import { Check, Plus } from 'lucide-react';
import Button from './Button';

const variants = {
  catalog: {
    base: 'w-full py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors',
    available: 'catalog',
    icon: 'w-3.5 h-3.5',
    added: 'En biblioteca',
    add: '+ Biblioteca',
  },
  detail: {
    base: 'flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors',
    available: 'primary',
    icon: 'w-4 h-4',
    added: 'En tu Biblioteca',
    add: 'Añadir a mi Biblioteca',
  },
};

export default function LibraryButton({ isAdded, onAdd, variant = 'catalog' }) {
  const style = variants[variant];
  const Icon = isAdded ? Check : Plus;
  const title = variant === 'catalog'
    ? (isAdded ? 'Este anime ya está en tu biblioteca personal' : 'Agregar a mi biblioteca')
    : undefined;

  return (
    <Button
      type="button"
      onClick={() => !isAdded && onAdd?.()}
      disabled={isAdded}
      title={title}
      variant={isAdded ? 'success' : style.available}
      className={`${style.base} ${
        isAdded ? 'font-bold opacity-90 cursor-default' : 'cursor-pointer'
      } ${variant === 'detail' && !isAdded ? 'shadow-lg shadow-purple-600/30' : ''}`}
    >
      <Icon className={style.icon} />
      <span>{isAdded ? style.added : style.add}</span>
    </Button>
  );
}
