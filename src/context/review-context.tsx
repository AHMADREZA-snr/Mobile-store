
"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import type { ReactNode } from "react";
import type { ProductReview } from "@/types/review";

interface ReviewContextType {
  reviews: ProductReview[];
  addReview: (
    review: Omit<ProductReview, "id" | "date">
  ) => void;
  getProductReviews: (productId: number) => ProductReview[];
}

interface ReviewProviderProps {
  children: ReactNode;
}

const ReviewContext = createContext<
  ReviewContextType | undefined
>(undefined);

export function ReviewProvider({
  children,
}: ReviewProviderProps) {
  const [reviews, setReviews] = useState<ProductReview[]>([]);

  function addReview(
    review: Omit<ProductReview, "id" | "date">
  ) {
    const newReview: ProductReview = {
      ...review,
      id: Date.now(),
      date: new Date().toISOString(),
    };

    setReviews((currentReviews) => [
      newReview,
      ...currentReviews,
    ]);
  }

  function getProductReviews(productId: number) {
    return reviews.filter(
      (review) => review.productId === productId
    );
  }

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        addReview,
        getProductReviews,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewContext);

  if (!context) {
    throw new Error(
      "useReviews must be used within a ReviewProvider."
    );
  }

  return context;
}
