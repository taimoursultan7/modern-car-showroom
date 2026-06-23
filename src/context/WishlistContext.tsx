import { createContext, useContext, useEffect, useState } from "react";
import type { Car } from "../pages/Inventory";

interface WishlistContextValue {
  wishlist: Car[];
  addToWishlist: (car: Car) => void;
  removeFromWishlist: (carId: string) => void;
  isInWishlist: (carId: string) => boolean;
  compareList: Car[];
  addToCompare: (car: Car) => void;
  removeFromCompare: (carId: string) => void;
  isInCompare: (carId: string) => boolean;
  clearCompare: () => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

const WISHLIST_KEY = "luxdrive-wishlist";
const COMPARE_KEY = "luxdrive-compare";

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<Car[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [compareList, setCompareList] = useState<Car[]>(() => {
    try {
      const saved = window.localStorage.getItem(COMPARE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem(COMPARE_KEY, JSON.stringify(compareList));
  }, [compareList]);

  const addToWishlist = (car: Car) => {
    setWishlist((prev) => {
      if (prev.some((c) => c.id === car.id)) return prev;
      return [...prev, car];
    });
  };

  const removeFromWishlist = (carId: string) => {
    setWishlist((prev) => prev.filter((c) => c.id !== carId));
  };

  const isInWishlist = (carId: string) => wishlist.some((c) => c.id === carId);

  const addToCompare = (car: Car) => {
    setCompareList((prev) => {
      if (prev.some((c) => c.id === car.id)) return prev;
      if (prev.length >= 3) {
        alert("You can compare up to 3 cars at a time. Please remove one to add another.");
        return prev;
      }
      return [...prev, car];
    });
  };

  const removeFromCompare = (carId: string) => {
    setCompareList((prev) => prev.filter((c) => c.id !== carId));
  };

  const isInCompare = (carId: string) => compareList.some((c) => c.id === carId);

  const clearCompare = () => setCompareList([]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        compareList,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
};
