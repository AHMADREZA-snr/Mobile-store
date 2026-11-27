"use client";

import { createContext, useContext, useState } from "react";

import type { ReactNode } from "react";
import type { Product } from "@/types/product";

interface CompareContextType {
  items: Product[];
  compareCount: number;
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: number) => void;
  isInCompare: (productId: number) => boolean;
  clearCompare: () => void;
}

interface CompareProviderProps {
  children: ReactNode;
}

const CompareContext = createContext<CompareContextType | undefined>(
  undefined
);

export function CompareProvider({ children }: CompareProviderProps) {
  const [items, setItems] = useState<Product[]>([]);

  function addToCompare(product: Product) {
    setItems((currentItems) => {
      const alreadyExists = currentItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists || currentItems.length >= 4) {
        return currentItems;
      }

      return [...currentItems, product];
    });
  }

  function removeFromCompare(productId: number) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  }

  function isInCompare(productId: number) {
    return items.some((item) => item.id === productId);
  }

  function clearCompare() {
    setItems([]);
  }

  const compareCount = items.length;

  return (
    <CompareContext.Provider
      value={{
        items,
        compareCount,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);

  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider.");
  }

  return context;
}