import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Car } from "./Inventory";
import { LoanCalculator } from "../components/LoanCalculator";
import { SendMessageForm } from "../components/SendMessageForm";

const RECENTLY_VIEWED_KEY = "luxdrive-recently-viewed";

const mockFetchCar = (id: string): Promise<Car | null> => {
  const all: Car[] = [
    {
      id: "1",
      brand: "BMW",
      model: "M8 Competition Coupe",
      price: 189900,
      fuelType: "Petrol",
      transmission: "Automatic",
      year: 2024,
      power: "617 hp",
      acceleration: "3.2s",
      image: "/images/bmw-m8-detail.jpg",
    },
    {
      id: "2",
      brand: "Mercedes-Benz",
      model: "AMG GT 63 S E Performance",
      price: 204500,
      fuelType: "Hybrid",
      transmission: "Automatic",
      year: 2024,
      power: "831 hp",
      acceleration: "2.9s",
      image: "/images/mercedes-amg-gt.jpg",
    },
    {
      id: "3",
      brand: "Audi",
      model: "RS e-tron GT",
      price: 151900,
      fuelType: "Electric",
      transmission: "Automatic",
      year: 2024,
      power: "637 hp",
      acceleration: "3.3s",
      image: "/images/audi-rs-etron.jpg",
    },
    {
      id: "4",
      brand: "Tesla",
      model: "Model S Plaid",
      price: 135000,
      fuelType: "Electric",
      transmission: "Automatic",
      year: 2024,
      power: "1,020 hp",
      acceleration: "1.99s",
      image: "/images/tesla-model-s.jpg",
    },
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(all.find((c) => c.id === id) ?? null);
    }, 600);
  });
};

export default function CarDetails() {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [testDriveSuccess, setTestDriveSuccess] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    mockFetchCar(id)
      .then((data) => {
        if (!active) return;
        if (!data) {
          setError("Vehicle not found");
        } else {
          setCar(data);
          setError(null);

          try {
            const existing = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
            const parsed: Car[] = existing ? JSON.parse(existing) : [];
            const filtered = parsed.filter((c) => c.id !== data.id);
            const updated = [data, ...filtered].slice(0, 4);
            window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
          } catch {
            // ignore
          }
        }
      })
      .catch(() => setError("Unable to load vehicle details"))
      .finally(() => setLoading(false));

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-slate-400">
        Loading specification sheet…
      </div>
    );
  }

  if (error || !car) {
    return <p className="text-sm text-red-500">{error ?? "Vehicle not found"}</p>;
  }

  const shareViaWhatsApp = () => {
    const message = `🏎️ *${car.brand} ${car.model}*\n\n💰 Price: $${car.price.toLocaleString()}\n🔋 ${car.fuelType} • ⚡ ${car.power}\n🚀 0-100 km/h: ${car.acceleration}\n\n🔗 View: ${window.location.href}\n\n✨ I'm interested in this vehicle. Please send me more details!`;
    
    const encodedMessage = encodeURIComponent(message);
    
    // WhatsApp link - https://wa.me/923490799233
    const whatsappUrl = `https://wa.me/923490799233?text=${encodedMessage}`;
    
    // Open WhatsApp chat
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.3em] text-sky-500">{car.brand}</p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{car.model}</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {car.year} • {car.fuelType} • {car.transmission}
        </p>
        
        {/* Quick Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={shareViaWhatsApp}
            className="flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-green-500/30 transition hover:bg-green-500"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span>Share via WhatsApp</span>
          </button>
          <button
            className="flex items-center gap-2 rounded-full border border-sky-500 px-4 py-2 text-xs font-semibold text-sky-500 transition hover:bg-sky-500 hover:text-white"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert('Link copied to clipboard! Share this car with friends.');
            }}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
            </svg>
            <span>Copy Link</span>
          </button>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900">
            <img src={car.image} alt={`${car.brand} ${car.model}`} className="h-full w-full object-cover" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 rounded-2xl border border-slate-800/60 bg-slate-900/60 text-[10px] text-slate-500"
              >
                <div className="flex h-full items-center justify-center">Gallery {i}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="space-y-2">
            <p className="text-[11px] font-medium text-slate-500">From</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
              ${car.price.toLocaleString()}
            </p>
            <p className="text-[11px] text-slate-500">Including manufacturer warranty & concierge delivery.</p>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-[11px] text-slate-500">
            <div>
              <dt>Power</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">{car.power}</dd>
            </div>
            <div>
              <dt>0–100 km/h</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">{car.acceleration}</dd>
            </div>
            <div>
              <dt>Fuel</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">{car.fuelType}</dd>
            </div>
            <div>
              <dt>Transmission</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">{car.transmission}</dd>
            </div>
          </dl>

          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              setTestDriveSuccess(true);
              form.reset();
              setTimeout(() => setTestDriveSuccess(false), 5000);
            }}
          >
            <p className="text-[11px] font-semibold text-slate-500">Book a private test drive</p>
            
            {testDriveSuccess && (
              <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-[11px]">
                <p className="font-semibold text-green-700 dark:text-green-400">
                  ✓ Test Drive Request Submitted!
                </p>
                <p className="mt-1 text-green-600 dark:text-green-500">
                  Our concierge team will contact you within 24 hours to confirm your preferred time and location.
                </p>
              </div>
            )}
            
            <input
              required
              name="name"
              placeholder="Full name"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              required
              name="phone"
              placeholder="Mobile number"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="submit"
              className="mt-1 w-full rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-sky-500/30 transition hover:bg-sky-400"
            >
              Book test drive
            </button>
          </form>

          <div className="space-y-2 border-t border-slate-200 pt-4 text-[11px] text-slate-500 dark:border-slate-800">
            <p className="font-semibold text-slate-700 dark:text-slate-100">Indicative finance</p>
            <p>
              From <span className="font-semibold text-slate-900 dark:text-slate-50">$2,290/mo</span> with 25%
              down payment over 48 months. Subject to credit approval.
            </p>
          </div>
        </aside>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <LoanCalculator basePrice={car.price} />
        <SendMessageForm defaultSubject={`Inquiry: ${car.brand} ${car.model}`} />
      </section>
    </div>
  );
}
