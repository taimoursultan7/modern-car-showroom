import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";
import { useMessages } from "../../context/MessageContext";
import { HeartIcon } from "../icons/HeartIcon";
import { EnvelopeIcon } from "../icons/EnvelopeIcon";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/inventory", label: "Inventory" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { wishlist } = useWishlist();
  const { user, isAuthenticated } = useAuth();
  const { unreadCount } = useMessages();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-slate-950/90 text-slate-50 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="/images/luxdrive-icon.jpg" 
            alt="LuxDrive Motors Logo" 
            className="h-10 w-10 rounded-lg object-cover shadow-lg"
            onError={(e) => {
              // Fallback if image doesn't load
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-wide">LuxDrive Motors</p>
            <p className="text-xs text-slate-400">Premium Car Showroom</p>
          </div>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-sky-400 ${
                  isActive ? "text-sky-400" : "text-slate-300"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="flex items-center gap-3">
            <Link
              to="/wishlist"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 shadow-sm transition hover:border-sky-500 hover:bg-slate-800"
              title="Wishlist"
            >
              <HeartIcon 
                className="h-5 w-5 text-rose-400" 
                filled={wishlist.length > 0}
              />
              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-[10px] font-bold text-white shadow-lg">
                  {wishlist.length}
                </span>
              )}
            </Link>
            {isAuthenticated && (
              <Link
                to="/dashboard"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 shadow-sm transition hover:border-sky-500 hover:bg-slate-800"
                title="Messages"
              >
                <EnvelopeIcon 
                  className="h-5 w-5 text-sky-400" 
                  hasNotification={unreadCount > 0}
                />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-[10px] font-bold text-white shadow-lg">
                    {unreadCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={toggleTheme}
              aria-label="Toggle color mode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 shadow-sm transition hover:border-sky-500 hover:text-sky-400"
            >
              {theme === "dark" ? (
                <span className="text-lg">☀️</span>
              ) : (
                <span className="text-lg">🌙</span>
              )}
            </button>
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="rounded-full border border-slate-700/80 bg-sky-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-sky-400"
                title={`${user?.firstName} ${user?.lastName}`}
              >
                {user?.firstName}
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-full border border-slate-700/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-100 transition hover:border-sky-500 hover:bg-sky-500 hover:text-white"
              >
                Login
              </Link>
            )}
          </div>
        </div>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 md:hidden"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-4 py-4 md:hidden">
          <div className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive ? "bg-sky-500/20 text-sky-400" : "text-slate-300 hover:bg-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
