'use client';

import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from 'react';
import { cn } from '../utils/cn';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;
}

interface ToastContextValue {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: string) => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, toast.duration || 5000);
    return () => clearTimeout(timer);
  }, [toast.duration, onClose]);

  const icons: Record<Toast['type'], string> = {
    success: '\u2713',
    error: '\u2717',
    warning: '\u26A0',
    info: '\u2139',
  };

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-lg border p-4 shadow-lg',
        'min-w-[320px] max-w-[420px]',
        'animate-in slide-in-from-right duration-300',
        {
          'border-green-200 bg-green-50': toast.type === 'success',
          'border-red-200 bg-red-50': toast.type === 'error',
          'border-yellow-200 bg-yellow-50': toast.type === 'warning',
          'border-blue-200 bg-blue-50': toast.type === 'info',
        },
      )}
    >
      <span
        className={cn('mt-0.5 text-lg', {
          'text-green-600': toast.type === 'success',
          'text-red-600': toast.type === 'error',
          'text-yellow-600': toast.type === 'warning',
          'text-blue-600': toast.type === 'info',
        })}
      >
        {icons[toast.type]}
      </span>
      <div className="flex-1">
        <p
          className={cn('text-sm font-medium', {
            'text-green-800': toast.type === 'success',
            'text-red-800': toast.type === 'error',
            'text-yellow-800': toast.type === 'warning',
            'text-blue-800': toast.type === 'info',
          })}
        >
          {toast.title}
        </p>
        {toast.description && (
          <p
            className={cn('mt-1 text-sm', {
              'text-green-700': toast.type === 'success',
              'text-red-700': toast.type === 'error',
              'text-yellow-700': toast.type === 'warning',
              'text-blue-700': toast.type === 'info',
            })}
          >
            {toast.description}
          </p>
        )}
      </div>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        &#x2715;
      </button>
    </div>
  );
}
