
"use client";

import { Star, MessageSquare } from "lucide-react";

import { useReviews } from "@/context/review-context";

interface ReviewListProps {
  productId: number;
}

export function ReviewList({ productId }: ReviewListProps) {
  const { getProductReviews } = useReviews();

  const reviews = getProductReviews(productId);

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
      <div>
        <h3 className="text-xl font-bold">
          Customer Reviews
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {reviews.length}{" "}
          {reviews.length === 1 ? "Review" : "Reviews"}
        </p>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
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
