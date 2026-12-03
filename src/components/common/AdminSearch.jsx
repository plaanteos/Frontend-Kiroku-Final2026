import React from 'react';
import { Search } from 'lucide-react';

export default function AdminSearch({ value, onChange, placeholder, className }) {
  return (
    <div className={`flex items-center bg-superficie-admin border border-[#1e2338] rounded-xl px-4 py-2.5 text-xs text-white ${className}`}>
      <Search className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="bg-transparent border-none text-white focus:outline-none w-full placeholder-slate-500"
      />
    </div>
  );
}
