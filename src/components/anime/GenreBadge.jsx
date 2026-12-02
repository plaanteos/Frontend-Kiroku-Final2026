import React from 'react';

const variants = {
  catalog: 'px-1.5 py-0.2 rounded-md bg-[#1a1d2e] text-[9px] font-medium border border-[#2b314e]',
  detail: 'px-2.5 py-0.5 rounded-lg bg-[#1a1d2e] text-[11px] font-semibold border border-[#2b314e]',
  table: 'px-2 py-0.5 rounded-md bg-[#181a2b] text-[10px] border border-[#23273e]',
};

export default function GenreBadge({ children, variant = 'detail' }) {
  return <span className={`text-purple-300 ${variants[variant]}`}>{children}</span>;
}
