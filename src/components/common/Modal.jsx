import React from 'react';

export default function Modal({ children, className, overlayClassName = 'p-4', onBackdropClick }) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm ${overlayClassName}`}
      onClick={onBackdropClick}
    >
      <div className={className} onClick={onBackdropClick ? (event) => event.stopPropagation() : undefined}>
        {children}
      </div>
    </div>
  );
}
