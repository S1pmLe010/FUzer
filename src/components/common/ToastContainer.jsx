import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ICONS = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5 pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || CheckCircle2;
        const accentColor =
          toast.type === 'warning'
            ? 'text-[#D4AF62]'
            : toast.type === 'info'
              ? 'text-[#969C96]'
              : 'text-[#087F5B]';

        return (
          <div
            key={toast.id}
            role="alert"
            className="pointer-events-auto flex items-start gap-3 border border-[#252B27] bg-[#111512]/95 px-4 py-3.5 shadow-2xl backdrop-blur-md animate-fade-in"
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${accentColor}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              {toast.title ? (
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4AF62]">
                  {toast.title}
                </p>
              ) : null}
              <p className="mt-0.5 text-sm leading-snug text-[#F5F5F0]">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#969C96] transition-colors hover:text-[#F5F5F0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
