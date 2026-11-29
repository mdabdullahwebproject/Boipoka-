import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium bg-white transition-all ${
            toast.tone === 'error'
              ? 'border-[#2b6777]/30 text-[#182b32]'
              : 'border-[#52ab98]/40 text-[#182b32]'
          }`}
        >
          {toast.tone === 'success' && <CheckCircle2 className="w-4 h-4 text-[#52ab98] shrink-0" />}
          {toast.tone === 'info' && <Info className="w-4 h-4 text-[#2b6777] shrink-0" />}
          {toast.tone === 'error' && <AlertCircle className="w-4 h-4 text-[#2b6777] shrink-0" />}
          <span className="leading-snug">{toast.text}</span>
        </div>
      ))}
    </div>
  );
};
