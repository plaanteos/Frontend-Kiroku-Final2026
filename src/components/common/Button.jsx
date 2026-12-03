import React from 'react';

const colors = {
  primary: 'bg-blue-600 hover:bg-blue-500 text-white',
  warning: 'bg-sky-400 hover:bg-sky-300 text-slate-950',
  success: 'bg-slate-400 text-slate-950',
  catalog: 'bg-[#1a1d2e] hover:bg-blue-600 text-slate-200 hover:text-white',
};

export default function Button({ variant = 'primary', type = 'button', className = '', ...props }) {
  return <button type={type} className={`${colors[variant]} ${className}`} {...props} />;
}
