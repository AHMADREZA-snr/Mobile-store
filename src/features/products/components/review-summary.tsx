
"use client";

import { Star } from "lucide-react";

import { useReviews } from "@/context/review-context";

interface ReviewSummaryProps {
  productId: number;
}

export function ReviewSummary({ productId }: ReviewSummaryProps) {
  const { getProductReviews } = useReviews();

  const reviews = getProductReviews(productId);

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews === 0
      ? 0
      : reviews.reduce((total, review) => total + review.rating, 0) /
        totalReviews;

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
  }));

  return (
    <section className="rounded-xl border p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Customer Reviews</h3>
        <p className="text-sm text-muted-foreground">
          Ratings submitted by our customers.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-4xl font-bold">
          {averageRating.toFixed(1)}
        </span>

        <div className="space-y-1">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                className={`size-4 ${
                  index < Math.round(averageRating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            Based on {totalReviews}{" "}
            {totalReviews === 1 ? "review" : "reviews"}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {ratingCounts.map(({ rating, count }) => {
          const percentage =
            totalReviews === 0 ? 0 : (count / totalReviews) * 100;

          return (
            <div key={rating} className="flex items-center gap-3">
              <span className="w-12 text-sm text-muted-foreground">
                {rating} stars
              </span>

              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-yellow-400 transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <span className="w-10 text-right text-sm text-muted-foreground">
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
