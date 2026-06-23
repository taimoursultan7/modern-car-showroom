import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useMessages } from "../context/MessageContext";
import { useToast } from "../context/ToastContext";
import { CheckmarkIcon } from "./icons/CheckmarkIcon";

interface SendMessageFormProps {
  defaultSubject?: string;
  onSuccess?: () => void;
}

export const SendMessageForm: React.FC<SendMessageFormProps> = ({ defaultSubject = "", onSuccess }) => {
  const { user, isAuthenticated } = useAuth();
  const { sendMessage } = useMessages();
  const { showSuccess: showSuccessToast } = useToast();
  const [subject, setSubject] = useState(defaultSubject);
  const [content, setContent] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert("Please log in to send messages to our concierge team.");
      return;
    }

    sendMessage(subject, content);
    
    // Show success overlay
    setShowSuccess(true);

    // Show toast notification
    showSuccessToast(
      "Message Sent to Concierge Team!",
      "Your message has been successfully delivered. Our concierge team will respond within 24 hours. Check your Dashboard inbox for updates."
    );

    // Reset form after slight delay
    setTimeout(() => {
      setSubject("");
      setContent("");
    }, 500);

    // Hide success overlay
    setTimeout(() => {
      setShowSuccess(false);
      onSuccess?.();
    }, 4000);
  };

  return (
    <div className="relative">
      {showSuccess && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-2xl backdrop-blur">
          <div className="space-y-4 px-8 text-center text-white">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <CheckmarkIcon className="h-12 w-12 text-white" animated />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-bold">Message Sent Successfully!</p>
              <p className="text-sm font-medium">Your message has been delivered to our concierge team</p>
              <p className="text-xs opacity-90">We will respond within 24 hours to discuss your inquiry.</p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2 text-xs">
              <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-white"></span>
              <span>Check your Dashboard inbox for our response</span>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
      >
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          Send Message to Concierge
        </h3>

        {!isAuthenticated && (
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-600 dark:text-amber-400">
            Please log in to send messages directly to your account inbox.
          </div>
        )}

        <div>
          <label className="block text-[11px] font-medium text-slate-500">Subject</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            placeholder="e.g., Test Drive Request - BMW M8"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-slate-500">Message</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={4}
            placeholder="Describe your inquiry or request..."
            className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-sky-500/30 transition hover:bg-sky-400"
        >
          Send Message
        </button>

        {isAuthenticated && user && (
          <p className="text-center text-[10px] text-slate-400">
            Sending as {user.firstName} {user.lastName} ({user.email})
          </p>
        )}
      </form>
    </div>
  );
};
