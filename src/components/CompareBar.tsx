import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

export const CompareBar: React.FC = () => {
  const { compareList, removeFromCompare, clearCompare } = useWishlist();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border border-slate-700/80 bg-slate-950/95 px-6 py-4 text-xs text-white shadow-2xl backdrop-blur">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-medium text-slate-400">Compare ({compareList.length}/3)</span>
          {compareList.map((car) => (
            <div key={car.id} className="flex items-center gap-2 rounded-lg bg-slate-900/80 px-3 py-1.5">
              <span className="text-[11px] font-semibold">{car.brand} {car.model.split(" ")[0]}</span>
              <button
                onClick={() => removeFromCompare(car.id)}
                className="text-slate-400 hover:text-white transition"
                title="Remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {compareList.length >= 2 && (
            <Link
              to="/compare"
              className="rounded-full bg-sky-500 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md transition hover:bg-sky-400"
            >
              Compare Now
            </Link>
          )}
          <button
            onClick={clearCompare}
            className="rounded-full border border-slate-600 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-400 hover:text-white"
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};
