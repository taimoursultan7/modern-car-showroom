import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { CompareBar } from "../components/CompareBar";
import { LiveChat } from "../components/LiveChat";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { ThemeProvider } from "../context/ThemeContext";
import { WishlistProvider } from "../context/WishlistContext";
import { AuthProvider } from "../context/AuthContext";
import { MessageProvider } from "../context/MessageContext";
import { ToastProvider } from "../context/ToastContext";

export const MainLayout: React.FC = () => {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <MessageProvider>
            <WishlistProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
        <Navbar />
        <Suspense fallback={<div className="flex h-[60vh] items-center justify-center text-slate-400">Loading...</div>}>
          <main className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </Suspense>
        <CompareBar />
        <WhatsAppButton />
        <LiveChat />
        <Footer />
      </div>
            </WishlistProvider>
          </MessageProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
};
