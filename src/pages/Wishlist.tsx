import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-4 text-center">
        <p className="text-2xl font-semibold">Your wishlist is empty</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Browse our inventory and save your favorite vehicles for later.
        </p>
        <Link
          to="/inventory"
          className="mt-4 inline-flex rounded-full bg-sky-500 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md transition hover:bg-sky-400"
        >
          Browse Inventory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Your Wishlist</h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {wishlist.length} vehicle{wishlist.length > 1 ? "s" : ""} saved for later
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {wishlist.map((car) => (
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
              <button
                onClick={(e) => {
                  e.preventDefault();
                  removeFromWishlist(car.id);
                }}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-lg shadow-md transition hover:bg-white hover:scale-110 dark:bg-slate-900/90"
                title="Remove from wishlist"
              >
                ❤️
              </button>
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
              <div className="mt-auto flex items-center justify-between pt-2">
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
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
