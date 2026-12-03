import React from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

export default function SpoilerBadge({ spoiler, compact = false }) {
  if (compact) {
    return spoiler ? (
      <span className="text-[10px] font-semibold text-sky-400 bg-sky-950/30 px-2 py-0.5 rounded border border-sky-900/30 w-fit">
        ⚠️ Contiene spoilers
      </span>
    ) : null;
  }

  const Icon = spoiler ? ShieldAlert : ShieldCheck;
  return (
    <div className={`flex items-center gap-1.5 text-[10px] ${spoiler ? 'text-sky-400' : 'text-slate-500'}`}>
      <Icon className="w-3 h-3" />
      <span>{spoiler ? 'Contiene spoilers' : 'Sin spoilers'}</span>
    </div>
  );
}
