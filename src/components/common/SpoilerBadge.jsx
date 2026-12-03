import React from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

export default function SpoilerBadge({ spoiler, compact = false }) {
  if (compact) {
    return spoiler ? (
      <span className="text-[10px] font-semibold text-rose-400 bg-rose-950/30 px-2 py-0.5 rounded border border-rose-900/30 w-fit">
        ⚠️ Contiene spoilers
      </span>
    ) : null;
  }

  const Icon = spoiler ? ShieldAlert : ShieldCheck;
  return (
    <div className={`flex items-center gap-1.5 text-[10px] ${spoiler ? 'text-rose-400' : 'text-slate-500'}`}>
      <Icon className="w-3 h-3" />
      <span>{spoiler ? 'Contiene spoilers' : 'Sin spoilers'}</span>
    </div>
  );
}
