import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export const ToastViewport = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print fixed top-[82px] right-4 left-4 sm:top-auto sm:right-auto sm:bottom-5 sm:left-5 z-[60] flex sm:w-full sm:max-w-[360px] flex-col gap-2.5 pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto animate-toast-in flex items-start gap-3 rounded-[4px] border border-[#171513]/15 bg-[#171513] px-4 py-3 text-[#F7F4EF] shadow-[0_14px_40px_rgba(23,21,19,0.28)]"
        >
          {toast.tone === 'success' && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86C090]" />
          )}
          {toast.tone === 'error' && (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A70]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[0.82rem] font-medium leading-snug">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-[0.74rem] text-[#CFC7BC]">{toast.description}</p>
            )}
          </div>
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.();
                dismissToast(toast.id);
              }}
              className="shrink-0 self-center border-b border-[#C97B55] font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#EBB89D] hover:text-white cursor-pointer"
            >
              {toast.actionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="shrink-0 text-[#9C9388] hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
