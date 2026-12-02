import React from 'react';
import { RefreshCw } from 'lucide-react';

export default function RefreshButton({ onClick, loading = false, disabled = false, children = 'Actualizar', className }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className || 'px-3.5 py-1.5 rounded-xl bg-superficie hover:bg-[#1a1d2e] border border-[#21263d] text-xs font-semibold text-slate-300 flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto'}
    >
      <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
      <span>{children}</span>
    </button>
  );
}
