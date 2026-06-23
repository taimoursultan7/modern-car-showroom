import { useState } from "react";
import { SendMessageForm } from "../components/SendMessageForm";

export default function Contact() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "");
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    
    // Show success message
    setShowSuccess(true);
    form.reset();

    // Hide after 4 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  return (
    <div className="space-y-10">
      <div className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">Contact our concierge team</h1>
        <p className="max-w-xl text-xs text-slate-500 dark:text-slate-400">
          Whether you&apos;re configuring your first performance car or adding to a collection, our specialists are on
          hand to help.
        </p>
        
        {showSuccess && (
          <div className="mt-4 rounded-2xl border border-green-500/20 bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-4 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-2xl text-white">
                ✓
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold text-green-700 dark:text-green-400">
                  Message Sent Successfully!
                </p>
                <p className="mt-1 text-green-600 dark:text-green-500">
                  Thank you for contacting LuxDrive Motors. Our concierge team has received your message and will respond within 24 hours.
                </p>
              </div>
            </div>
          </div>
        )}
        <form
          className="mt-4 space-y-3 rounded-3xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="block text-[11px] font-medium text-slate-500">Full name</label>
            <input
              name="name"
              required
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500">Email</label>
            <input
              name="email"
              required
              type="email"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500">Message</label>
            <textarea
              name="message"
              required
              rows={4}
              className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-sky-500/30 transition hover:bg-sky-400"
          >
            Submit enquiry
          </button>
        </form>
      </section>
      <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-5 text-xs text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Showroom</h2>
          <p className="mt-2">Level 29, Marina Bay Financial Centre</p>
          <p>Monday – Saturday, 10:00 – 20:00</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Live chat</h2>
          <p className="mt-2">
            Our live chat is available within business hours. Click the bottom-right chat badge to be connected to a
            specialist.
          </p>
        </div>
      </aside>
      </div>

      {/* Send Message (for logged-in users) */}
      <section className="mx-auto max-w-2xl">
        <SendMessageForm defaultSubject="General Inquiry" />
      </section>
    </div>
  );
}
