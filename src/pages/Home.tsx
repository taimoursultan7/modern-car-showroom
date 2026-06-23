import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Car } from "./Inventory";

const RECENTLY_VIEWED_KEY = "luxdrive-recently-viewed";

export default function Home() {
  const [stats, setStats] = useState({ cars: 0, clients: 0, cities: 0 });
  const [recentlyViewed, setRecentlyViewed] = useState<Car[]>([]);

  useEffect(() => {
    const targetStats = { cars: 120, clients: 2400, cities: 18 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setStats({
        cars: Math.floor(targetStats.cars * progress),
        clients: Math.floor(targetStats.clients * progress),
        cities: Math.floor(targetStats.cities * progress),
      });
      if (step >= steps) {
        setStats(targetStats);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
      if (saved) {
        setRecentlyViewed(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img 
              src="/images/luxdrive-icon.jpg" 
              alt="LuxDrive Motors" 
              className="h-14 w-14 rounded-xl object-cover shadow-xl"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">Luxury Redefined</p>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Discover the world&apos;s most iconic performance machines.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            LuxDrive Motors curates a selection of flagship models from BMW, Mercedes-Benz, Audi, Tesla and more.
            Explore, compare and reserve your next masterpiece from the comfort of your home.
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              to="/inventory"
              className="rounded-full bg-sky-500 px-6 py-2 text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
            >
              Explore Inventory
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-slate-300 px-6 py-2 text-slate-800 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-200"
            >
              Book a Consultation
            </Link>
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-6 text-xs">
            <div>
              <dt className="text-slate-400">Curated vehicles</dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">{stats.cars}+</dd>
            </div>
            <div>
              <dt className="text-slate-400">Satisfied clients</dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {(stats.clients / 1000).toFixed(1)}k
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Cities served</dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">{stats.cities}</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 shadow-2xl">
            <img
              src="/images/hero-luxury-car.jpg"
              alt="Luxury sports car in a dark studio"
              className="h-full w-full object-cover object-center opacity-90"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-10 -bottom-6 rounded-2xl border border-slate-700/70 bg-slate-900/95 p-4 text-[11px] text-slate-300 shadow-xl">
            <p className="font-semibold text-slate-50">Instant concierge support</p>
            <p className="mt-1 text-slate-400">
              Live chat with an automotive specialist, schedule test drives, and receive tailored finance offers in
              minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="space-y-6">
        <header className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Featured masterpieces</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Handpicked flagships delivering the perfect balance of presence, performance and innovation.
            </p>
          </div>
          <Link to="/inventory" className="text-xs font-semibold text-sky-500 hover:text-sky-400">
            View full inventory →
          </Link>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {["BMW M8 Competition", "Mercedes-AMG GT", "Audi RS e-tron GT"].map((name, idx) => (
            <article
              key={name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm transition hover:-translate-y-1 hover:border-sky-400/80 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={`/images/${idx === 0 ? "bmw-m8-detail" : idx === 1 ? "mercedes-amg-gt" : "audi-rs-etron"}.jpg`}
                  alt={name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-100">
                  2024 • New
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">{name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Twin-turbocharged performance, executive comfort and track-focused dynamics in one striking
                  silhouette.
                </p>
                <div className="mt-auto flex items-center justify-between text-[11px] text-slate-500">
                  <p>0–100 km/h in 3.2s</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">From $189,900</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-6">
        <header className="max-w-xl">
          <h2 className="text-xl font-semibold tracking-tight">Owners who chose LuxDrive</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            We partner with enthusiasts, entrepreneurs and collectors who expect more from their automotive
            experience.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {["Impeccable delivery and attention to detail.", "Transparent finance options and concierge service.", "Truly premium from the first call to handover."].map(
            (quote, i) => (
              <figure
                key={i}
                className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <p className="text-slate-500 dark:text-slate-300">“{quote}”</p>
                <figcaption className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{i === 0 ? "Arjun M." : i === 1 ? "Isabella R." : "Daniel K."}</span>
                  <span>{i === 0 ? "BMW M8" : i === 1 ? "Tesla Model S Plaid" : "Mercedes-AMG G 63"}</span>
                </figcaption>
              </figure>
            )
          )}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-6">
          <header>
            <h2 className="text-xl font-semibold tracking-tight">Recently viewed</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Pick up where you left off — your browsing history.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-4">
            {recentlyViewed.slice(0, 4).map((car) => (
              <Link
                key={car.id}
                to={`/cars/${car.id}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white/80 text-xs shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">{car.brand}</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{car.model}</p>
                  <p className="mt-1 font-semibold text-sky-500">${car.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="overflow-hidden rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-8 py-12 text-center shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">Ready to drive?</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Schedule a private consultation
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-400">
          Our automotive specialists are available to discuss bespoke configurations, arrange test drives and design
          financing tailored to your requirements.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-sky-500 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
          >
            Get in Touch
          </Link>
          <Link
            to="/inventory"
            className="rounded-full border border-slate-600 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-slate-100 transition hover:border-sky-400 hover:text-sky-400"
          >
            Explore Inventory
          </Link>
        </div>
      </section>
    </div>
  );
}
