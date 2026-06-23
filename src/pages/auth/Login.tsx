import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { PasswordField } from "../../components/PasswordField";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = e.currentTarget;
    const email = String(form.email.value);
    const password = String(form.password.value);

    const success = await login(email, password);

    if (success) {
      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }

    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <header className="space-y-4 text-center">
        <div className="flex justify-center">
          <img 
            src="/images/luxdrive-full-logo.jpg" 
            alt="LuxDrive Motors" 
            className="h-20 rounded-xl object-contain shadow-lg"
          />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Client Portal</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Access saved configurations, wishlists and finance applications.
        </p>
        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs text-red-600 dark:text-red-400">
            {error}
          </div>
        )}
      </header>
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-3xl border border-slate-200 bg-white/80 p-6 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
      >
        <div>
          <label className="block text-[11px] font-medium text-slate-500">Email</label>
          <input
            name="email"
            type="email"
            required
            defaultValue="taimoursultan07@gmail.com"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-slate-500">Password</label>
          <PasswordField name="password" defaultValue="taimour7@@" />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-sky-500/30 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <p className="pt-2 text-center text-[11px] text-slate-500">
          New to LuxDrive?{" "}
          <Link to="/register" className="font-semibold text-sky-500 hover:text-sky-400">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
