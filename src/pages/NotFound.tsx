import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center space-y-6 text-center">
      <img 
        src="/images/luxdrive-icon.jpg" 
        alt="LuxDrive Motors" 
        className="h-20 w-20 rounded-xl object-cover opacity-50 shadow-lg"
      />
      <div className="space-y-2">
        <h1 className="text-6xl font-bold text-slate-900 dark:text-slate-100">404</h1>
        <p className="text-2xl font-semibold text-slate-700 dark:text-slate-300">Page Not Found</p>
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
          The page you're looking for doesn't exist or has been moved. Return to our showroom to continue browsing.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-sky-500 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md transition hover:bg-sky-400"
        >
          Go Home
        </Link>
        <Link
          to="/inventory"
          className="rounded-full border border-slate-300 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-300"
        >
          Browse Inventory
        </Link>
      </div>
      <div className="pt-8 text-xs text-slate-400">
        <p>🏎️ Lost your way? Our concierge team is here to help.</p>
      </div>
    </div>
  );
}
