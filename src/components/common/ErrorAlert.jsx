import React from 'react';
import { AlertTriangle } from 'lucide-react';

const variants = {
  catalog: 'p-4 rounded-2xl bg-rose-950/40 border border-rose-800/40 flex items-center gap-3 text-xs text-rose-300',
  profile: 'p-3 rounded-xl bg-rose-950/40 border border-rose-800/40 flex items-center justify-center gap-2 text-xs text-rose-300 text-center',
  adminGenre: 'p-3.5 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300 flex items-center gap-2',
  adminUser: 'p-4 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300 flex items-center gap-2',
};

export default function ErrorAlert({ message, variant = 'catalog' }) {
  if (!message) return null;
  return (
    <div className={variants[variant]}>
      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}
