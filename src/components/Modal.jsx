import React from 'react';

const Modal = ({ isOpen, onClose, children, className = '' }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-[94vw] max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-[110] bg-amber-100 text-amber-800 rounded-full px-3 py-1 shadow hover:shadow-md active:scale-95"
          aria-label="Close modal"
        >
          Close
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
