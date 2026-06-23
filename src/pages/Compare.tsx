import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useWishlist();

  if (compareList.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-4 text-center">
        <p className="text-2xl font-semibold">No cars to compare</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Add vehicles from the inventory to compare their specifications side-by-side.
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
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Compare Vehicles</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Side-by-side comparison of {compareList.length} vehicle{compareList.length > 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={clearCompare}
          className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-sky-400 hover:bg-sky-500 hover:text-white dark:border-slate-700 dark:text-slate-300"
        >
          Clear All
        </button>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-slate-50 p-4 text-left dark:bg-slate-950"></th>
              {compareList.map((car) => (
                <th
                  key={car.id}
                  className="min-w-[240px] border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="space-y-3">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="aspect-video w-full rounded-lg object-cover"
                    />
                    <div className="text-left">
                      <p className="text-[11px] uppercase tracking-wide text-slate-400">{car.brand}</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{car.model}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-sky-500">${car.price.toLocaleString()}</p>
                      <button
                        onClick={() => removeFromCompare(car.id)}
                        className="text-[11px] text-slate-400 transition hover:text-red-500"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[11px]">
            <tr className="border-t border-slate-200 dark:border-slate-800">
              <td className="sticky left-0 bg-slate-50 p-4 font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                Year
              </td>
              {compareList.map((car) => (
                <td
                  key={car.id}
                  className="border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  {car.year}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200 dark:border-slate-800">
              <td className="sticky left-0 bg-slate-50 p-4 font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                Power
              </td>
              {compareList.map((car) => (
                <td
                  key={car.id}
                  className="border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  {car.power}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200 dark:border-slate-800">
              <td className="sticky left-0 bg-slate-50 p-4 font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                0–100 km/h
              </td>
              {compareList.map((car) => (
                <td
                  key={car.id}
                  className="border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  {car.acceleration}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200 dark:border-slate-800">
              <td className="sticky left-0 bg-slate-50 p-4 font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                Fuel Type
              </td>
              {compareList.map((car) => (
                <td
                  key={car.id}
                  className="border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  {car.fuelType}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200 dark:border-slate-800">
              <td className="sticky left-0 bg-slate-50 p-4 font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                Transmission
              </td>
              {compareList.map((car) => (
                <td
                  key={car.id}
                  className="border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  {car.transmission}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200 dark:border-slate-800">
              <td className="sticky left-0 bg-slate-50 p-4 font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                Actions
              </td>
              {compareList.map((car) => (
                <td
                  key={car.id}
                  className="border-l border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <Link
                    to={`/cars/${car.id}`}
                    className="inline-block rounded-full bg-sky-500 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-sky-400"
                  >
                    View Details
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
