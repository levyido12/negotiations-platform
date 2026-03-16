import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { cn } from '../../utils/helpers';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
}

const icons = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const styles = {
  success: 'bg-success-50 border-success-200 text-success-900',
  error: 'bg-danger-50 border-danger-200 text-danger-900',
  warning: 'bg-warning-50 border-warning-200 text-warning-900',
  info: 'bg-brand-50 border-brand-200 text-brand-900',
};

const iconStyles = {
  success: 'text-success-500',
  error: 'text-danger-500',
  warning: 'text-warning-500',
  info: 'text-brand-500',
};

function ToastItem({ toast, onDismiss }: { toast: ToastMessage; onDismiss: (id: string) => void }) {
  const Icon = icons[toast.type];

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 5000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.95 }}
      className={cn('flex items-start gap-3 p-4 rounded-xl border shadow-elevated max-w-sm', styles[toast.type])}
    >
      <Icon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', iconStyles[toast.type])} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold">{toast.title}</p>
        {toast.description && <p className="text-xs mt-0.5 opacity-80">{toast.description}</p>}
      </div>
      <button onClick={() => onDismiss(toast.id)} className="p-0.5 rounded hover:bg-black/5 transition-colors flex-shrink-0">
        <X className="w-4 h-4 opacity-50" />
      </button>
    </motion.div>
  );
}

// Global toast state — simple singleton for demo purposes
let toastListener: ((toasts: ToastMessage[]) => void) | null = null;
let toastQueue: ToastMessage[] = [];

export function showToast(toast: Omit<ToastMessage, 'id'>) {
  const newToast = { ...toast, id: Date.now().toString() };
  toastQueue = [...toastQueue, newToast];
  toastListener?.(toastQueue);
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    toastListener = setToasts;
    return () => { toastListener = null; };
  }, []);

  const dismiss = (id: string) => {
    toastQueue = toastQueue.filter((t) => t.id !== id);
    setToasts(toastQueue);
  };

  return (
    <div className="fixed top-4 right-4 z-[100] space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}
