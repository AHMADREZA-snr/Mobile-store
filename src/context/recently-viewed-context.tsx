"use client";

import { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";
import type { Product } from "@/types/product";

interface RecentlyViewedContextType {
  items: Product[];
  addToRecentlyViewed: (product: Product) => void;
  clearRecentlyViewed: () => void;
}

interface RecentlyViewedProviderProps {
  children: ReactNode;
}

const RecentlyViewedContext = createContext<
  RecentlyViewedContextType | undefined
>(undefined);

export function RecentlyViewedProvider({
  children,
}: RecentlyViewedProviderProps) {
  const [items, setItems] = useState<Product[]>([]);

  const addToRecentlyViewed = useCallback((product: Product) => {
    setItems((currentItems) => {
      const filteredItems = currentItems.filter(
        (item) => item.id !== product.id,
      );

      return [product, ...filteredItems].slice(0, 8);
    });
  }, []);

  function clearRecentlyViewed() {
    setItems([]);
  }

  return (
    <RecentlyViewedContext.Provider
      value={{
        items,
        addToRecentlyViewed,
        clearRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);

  if (!context) {
    throw new Error(
      "useRecentlyViewed must be used within a RecentlyViewedProvider.",
    );
  }

  return context;
}
