import React from 'react';

const colors = {
  primary: 'bg-purple-600 hover:bg-purple-500 text-white',
  warning: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
  success: 'bg-lime-400 text-slate-950',
  catalog: 'bg-[#1a1d2e] hover:bg-purple-600 text-slate-200 hover:text-white',
};

export default function Button({ variant = 'primary', type = 'button', className = '', ...props }) {
  return <button type={type} className={`${colors[variant]} ${className}`} {...props} />;
}
