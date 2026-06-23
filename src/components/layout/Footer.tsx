import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-950/95 py-10 text-slate-400 dark:border-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-start gap-3">
          <img 
            src="/images/luxdrive-icon.jpg" 
            alt="LuxDrive Motors" 
            className="h-12 w-12 rounded-lg object-cover shadow-lg"
          />
          <div>
            <p className="text-sm font-bold text-slate-100">LuxDrive Motors</p>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-400">
              Experience a curated collection of the world&apos;s most desirable automobiles, with concierge-level
              service from browsing to delivery.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs">
          <Link to="/about" className="hover:text-sky-400">
            About
          </Link>
          <Link to="/services" className="hover:text-sky-400">
            Services
          </Link>
          <Link to="/brand" className="hover:text-sky-400">
            Brand
          </Link>
          <Link to="/contact" className="hover:text-sky-400">
            Contact
          </Link>
          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} LuxDrive Motors. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
