import { useEffect, useState } from 'react';
import cn from 'classnames';

export default function Toast({ message, show, onClose }) {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(onClose, 2400);
    return () => clearTimeout(t);
  }, [show, onClose]);

  return (
    <div
      aria-live="polite"
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl shadow-soft border",
        "bg-card text-teal-dark border-border transition-opacity",
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      {message}
    </div>
  );
}
