import { useState, useEffect, useCallback } from 'react';
import type { NewOrderData } from '@/hooks/useOrderNotifications';

interface ToastItem {
  id: string;
  order: NewOrderData;
  removing: boolean;
}

export default function NotificationToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((order: NewOrderData) => {
    const toastId = `${order.id}-${Date.now()}`;
    setToasts((prev) => [...prev.slice(-4), { id: toastId, order, removing: false }]);

    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === toastId ? { ...t, removing: true } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toastId));
      }, 400);
    }, 6000);
  }, []);

  const dismissToast = useCallback((toastId: string) => {
    setToasts((prev) => prev.map((t) => (t.id === toastId ? { ...t, removing: true } : t)));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 400);
  }, []);

  // Expose addToast via a global event so AdminLayout can trigger it
  useEffect(() => {
    const handler = (e: CustomEvent<NewOrderData>) => addToast(e.detail);
    window.addEventListener('admin:new-order' as any, handler as any);
    return () => window.removeEventListener('admin:new-order' as any, handler as any);
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 left-5 z-[200] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto bg-background-50 border border-background-200/70 rounded-xl shadow-lg p-4 flex items-start gap-3 transition-all duration-400 ${
            toast.removing
              ? 'opacity-0 translate-x-4 scale-95'
              : 'opacity-100 translate-x-0 scale-100 animate-slide-in-left'
          }`}
        >
          {/* Icon */}
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <i className="ri-shopping-bag-line text-primary-600 text-lg" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse flex-shrink-0" />
              <p className="text-sm font-heading font-bold text-foreground-950 whitespace-nowrap">طلب جديد!</p>
            </div>
            <p className="text-xs text-foreground-600 font-body mb-1">
              <span className="font-semibold text-foreground-800">{toast.order.customer_name}</span>
              {' — '}
              <span className="font-mono font-bold text-foreground-900">{toast.order.total} ج</span>
            </p>
            <p className="text-[10px] text-foreground-400 font-body">
              {new Date(toast.order.created_at).toLocaleTimeString('ar-EG', {
                hour: '2-digit',
                minute: '2-digit',
              })}
              {' — '}
              <span className="font-mono">#{toast.order.id.slice(0, 8)}</span>
            </p>
          </div>

          {/* Close */}
          <button
            onClick={() => dismissToast(toast.id)}
            className="w-6 h-6 flex items-center justify-center rounded-full text-foreground-300 hover:text-foreground-500 hover:bg-background-100 transition-colors cursor-pointer flex-shrink-0"
          >
            <i className="ri-close-line text-xs" />
          </button>
        </div>
      ))}
    </div>
  );
}