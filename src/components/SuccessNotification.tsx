import { useEffect, useState } from "react";

interface SuccessNotificationProps {
  message: string;
  show: boolean;
  onClose?: () => void;
  duration?: number;
}

export const SuccessNotification: React.FC<SuccessNotificationProps> = ({
  message,
  show,
  onClose,
  duration = 3000,
}) => {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    setVisible(show);
    if (show && duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false);
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-slide-up">
      <div className="flex items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/95 px-6 py-3 text-white shadow-2xl backdrop-blur">
        <span className="text-2xl">✓</span>
        <p className="text-sm font-semibold">{message}</p>
        {onClose && (
          <button
            onClick={() => {
              setVisible(false);
              onClose();
            }}
            className="ml-2 text-white/80 transition hover:text-white"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
