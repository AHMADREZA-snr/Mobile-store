
"use client";

import { useState } from "react";
import { Star, MessageSquare } from "lucide-react";

import { useReviews } from "@/context/review-context";

type ReviewSortOption = "newest" | "highest" | "lowest";

interface ReviewListProps {
  productId: number;
}

export function ReviewList({ productId }: ReviewListProps) {
  const { getProductReviews } = useReviews();

  const [sortBy, setSortBy] = useState<ReviewSortOption>("newest");

  const reviews = getProductReviews(productId);

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "highest") {
      return b.rating - a.rating;
    }

    if (sortBy === "lowest") {
      return a.rating - b.rating;
    }

    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  if (reviews.length === 0) {
    return (
      <div className="rounded-xl border border-border p-8 text-center">
        <MessageSquare
          size={32}
          className="mx-auto text-muted-foreground"
        />

        <h3 className="mt-3 font-semibold">
          No Reviews Yet
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Be the first to share your experience.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">
            Customer Reviews
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {reviews.length}{" "}
            {reviews.length === 1 ? "Review" : "Reviews"}
          </p>
        </div>

        <select
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value as ReviewSortOption)
          }
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          aria-label="Sort reviews"
        >
          <option value="newest">Newest First</option>
          <option value="highest">Highest Rating</option>
          <option value="lowest">Lowest Rating</option>
        </select>
      </div>

      <div className="space-y-4">
        {sortedReviews.map((review) => (
          <article
            key={review.id}
            className="rounded-xl border border-border p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold">
                  {review.reviewerName}
                </h4>

                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(review.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div
                className="flex items-center gap-1"
                aria-label={`Rated ${review.rating} out of 5`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className={
                      index < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {review.comment}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
