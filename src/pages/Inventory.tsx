import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";
export type Transmission = "Automatic" | "Manual";

export interface Car {
  id: string;
  brand: string;
  model: string;
  price: number;
  fuelType: FuelType;
  transmission: Transmission;
  year: number;
  image: string;
  power: string;
  acceleration: string;
}

const INVENTORY_KEY = "luxdrive-inventory-filters";

export default function Inventory() {
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCompare, removeFromCompare, isInCompare } =
    useWishlist();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [sort, setSort] = useState("featured");

  const shareCarViaWhatsApp = (car: Car) => {
    const message = `🏎️ *${car.brand} ${car.model}*\n\n💰 Price: $${car.price.toLocaleString()}\n🔋 ${car.fuelType} • ⚡ ${car.power}\n🚀 0-100 km/h: ${car.acceleration}\n\n🔗 View: ${window.location.origin}/cars/${car.id}\n\n✨ I'm interested in this vehicle!`;
    
    const encodedMessage = encodeURIComponent(message);
    
    // WhatsApp link - https://wa.me/923490799233
    const whatsappUrl = `https://wa.me/923490799233?text=${encodedMessage}`;
    
    // Open WhatsApp chat
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const cars: Car[] = useMemo(
    () => [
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
    ],
    []
  );

  useEffect(() => {
    const saved = window.localStorage.getItem(INVENTORY_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSearch(parsed.search ?? "");
        setBrand(parsed.brand ?? "All");
        setFuelType(parsed.fuelType ?? "All");
        setTransmission(parsed.transmission ?? "All");
        setSort(parsed.sort ?? "featured");
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      INVENTORY_KEY,
      JSON.stringify({ search, brand, fuelType, transmission, sort })
    );
  }, [search, brand, fuelType, transmission, sort]);

  const filtered = useMemo(() => {
    let result = [...cars];

    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(
        (c) => c.brand.toLowerCase().includes(s) || c.model.toLowerCase().includes(s)
      );
    }

    if (brand !== "All") result = result.filter((c) => c.brand === brand);
    if (fuelType !== "All") result = result.filter((c) => c.fuelType === fuelType);
    if (transmission !== "All") result = result.filter((c) => c.transmission === transmission);

    if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sort === "year-desc") result.sort((a, b) => b.year - a.year);

    return result;
  }, [search, brand, fuelType, transmission, sort, cars]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">Inventory</h1>
        <p className="max-w-2xl text-xs text-slate-500 dark:text-slate-400">
          Fine-tuned filters help you quickly surface the perfect configuration by brand, powertrain, transmission
          and price. All vehicles listed are physically available or inbound.
        </p>
      </header>

      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/80 p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70 md:flex-row md:items-end md:justify-between">
        <div className="flex-1 space-y-2">
          <label className="block text-[11px] font-medium text-slate-500">Search by brand or model</label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. M8, AMG, RS e-tron, Plaid"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <div className="grid flex-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-500">Brand</label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              {[
                "All",
                "BMW",
                "Mercedes-Benz",
                "Audi",
                "Tesla",
              ].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500">Fuel</label>
            <select
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              {["All", "Petrol", "Diesel", "Hybrid", "Electric"].map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500">Transmission</label>
            <select
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              {["All", "Automatic", "Manual"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="w-full space-y-2 md:w-48">
          <label className="block text-[11px] font-medium text-slate-500">Sort by</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="year-desc">Model Year: Newest</option>
          </select>
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] text-slate-500">
          Showing <span className="font-semibold text-slate-900 dark:text-slate-100">{filtered.length}</span> of
          {" "}
          <span className="font-semibold text-slate-900 dark:text-slate-100">{cars.length}</span> vehicles
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {filtered.map((car) => (
            <article
              key={car.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/80 text-xs shadow-sm transition hover:-translate-y-1 hover:border-sky-400/80 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
            >
              <Link to={`/cars/${car.id}`} className="relative aspect-video overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-100">
                  {car.year} • New
                </span>
                <div className="absolute right-3 top-3 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      isInWishlist(car.id) ? removeFromWishlist(car.id) : addToWishlist(car);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-lg shadow-md transition hover:bg-white hover:scale-110 dark:bg-slate-900/90"
                    title={isInWishlist(car.id) ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    {isInWishlist(car.id) ? "❤️" : "🤍"}
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      isInCompare(car.id) ? removeFromCompare(car.id) : addToCompare(car);
                    }}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-lg shadow-md transition hover:scale-110 ${
                      isInCompare(car.id)
                        ? "bg-sky-500 text-white"
                        : "bg-white/90 hover:bg-white dark:bg-slate-900/90"
                    }`}
                    title={isInCompare(car.id) ? "Remove from compare" : "Add to compare"}
                  >
                    {isInCompare(car.id) ? "✓" : "⚖️"}
                  </button>
                </div>
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">{car.brand}</p>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">{car.model}</h2>
                </div>
                <dl className="mt-2 grid grid-cols-3 gap-2 text-[11px] text-slate-500">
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
                </dl>
                <div className="mt-auto space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                      ${car.price.toLocaleString()}
                    </p>
                    <Link
                      to={`/cars/${car.id}`}
                      className="rounded-full border border-slate-300 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 transition hover:border-sky-400 hover:bg-sky-500 hover:text-white dark:border-slate-700 dark:text-slate-100"
                    >
                      View details
                    </Link>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      shareCarViaWhatsApp(car);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-green-500"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span>Share on WhatsApp</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
