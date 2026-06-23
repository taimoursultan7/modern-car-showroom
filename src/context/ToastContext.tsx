import { createContext, useContext, useState } from "react";
import { Toast, ToastMessage } from "../components/Toast";

interface ToastContextValue {
  showToast: (title: string, message: string, type?: "success" | "error" | "info") => void;
  showSuccess: (title: string, message: string) => void;
  showError: (title: string, message: string) => void;
  showInfo: (title: string, message: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (title: string, message: string, type: "success" | "error" | "info" = "info") => {
    setToast({
      id: `toast-${Date.now()}`,
      title,
      message,
      type,
      duration: 4000,
    });
  };

  const showSuccess = (title: string, message: string) => showToast(title, message, "success");
  const showError = (title: string, message: string) => showToast(title, message, "error");
  const showInfo = (title: string, message: string) => showToast(title, message, "info");

  return (
    <ToastContext.Provider value={{ showToast, showSuccess, showError, showInfo }}>
      {children}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
};
