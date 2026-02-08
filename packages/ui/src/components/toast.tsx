import * as React from "react";

type Toast = {
  id: string;
  title: string;
  description?: string;
};

type ToastContextValue = {
  toasts: Toast[];
  addToast(toast: Omit<Toast, "id">): void;
  removeToast(id: string): void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  function addToast(toast: Omit<Toast, "id">) {
    setToasts((prev) => [...prev, { ...toast, id: crypto.randomUUID() }]);
  }

  function removeToast(id: string) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

export function ToastViewport() {
  const { toasts, removeToast } = useToast();

  return (
    <div aria-live="polite" aria-relevant="additions" data-toast-viewport>
      {toasts.map((toast) => (
        <div key={toast.id} role="status" data-toast>
          <div data-slot="title">{toast.title}</div>

          {toast.description && (
            <div data-slot="description">{toast.description}</div>
          )}

          <button
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            data-slot="close"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
