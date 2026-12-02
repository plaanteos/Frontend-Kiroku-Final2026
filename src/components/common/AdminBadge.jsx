import React from 'react';
import { Crown } from 'lucide-react';

const variants = {
  review: {
    badge: 'px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/50 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm',
    icon: 'w-2.5 h-2.5 text-amber-400',
  },
  compact: {
    badge: 'px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[9px] font-black uppercase flex items-center gap-0.5 border border-amber-400/40',
    icon: 'w-2 h-2 text-amber-400',
  },
  table: {
    badge: 'px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 border border-amber-400/40',
    icon: 'w-2.5 h-2.5 text-amber-400',
  },
  profile: {
    badge: 'px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-amber-400/20 text-amber-400 border border-amber-400/40',
  },
};

export default function AdminBadge({ variant = 'review' }) {
  const style = variants[variant];
  return (
    <span className={style.badge}>
      {style.icon && <Crown className={style.icon} />}
      <span>Admin</span>
    </span>
  );
}
