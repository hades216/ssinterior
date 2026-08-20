import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#111111] text-white p-4 rounded-xs border-l-4 border-[#C5A880] shadow-2xl flex items-start justify-between gap-3 animate-fadeIn"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold font-cinzel text-white leading-tight">
                {toast.title}
              </p>
              {toast.message && (
                <p className="text-[11px] text-[#A69C8E] leading-snug">
                  {toast.message}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => dismissToast(toast.id)}
            className="p-1 text-[#888] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
