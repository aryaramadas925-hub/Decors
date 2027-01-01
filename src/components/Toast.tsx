import React from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast, setCartOpen } = useStore();
  if (!toast) return null;

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up"
      role="status"
      aria-live="polite"
    >
      <div className="px-4 py-2.5 bg-[#1F1E1C] text-[#F8F6F1] rounded-sm shadow-lg flex items-center gap-3 text-[13px] whitespace-nowrap">
        <Check className="w-4 h-4 text-[#B08968] shrink-0" />
        <span>{toast.text}</span>
        {toast.text.toLowerCase().includes('bag') && (
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-1 pl-3 border-l border-[#F8F6F1]/20 font-medium text-[#E5DACB] hover:text-[#FFFFFF] transition-colors"
          >
            View Bag
          </button>
        )}
      </div>
    </div>
  );
};
