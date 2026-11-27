
"use client";

import { useState } from "react";
import { Star } from "lucide-react";

import { useReviews } from "@/context/review-context";

interface ReviewFormProps {
  productId: number;
}

export function ReviewForm({ productId }: ReviewFormProps) {
  const { addReview } = useReviews();

  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!reviewerName.trim() || !comment.trim()) {
      return;
    }

    addReview({
      productId,
      reviewerName: reviewerName.trim(),
      rating,
      comment: comment.trim(),
    });

    setReviewerName("");
    setRating(5);
    setComment("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-border p-5"
    >
      <h3 className="text-lg font-semibold">
        Write a Review
      </h3>

      <div className="space-y-2">
        <label
          htmlFor="reviewerName"
          className="text-sm font-medium"
        >
          Your Name
        </label>

        <input
          id="reviewerName"
          type="text"
          value={reviewerName}
          onChange={(event) => setReviewerName(event.target.value)}
          placeholder="Enter your name"
          required
          maxLength={60}
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Your Rating
        </label>

        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} out of 5`}
              aria-pressed={rating === value}
              className="transition-transform hover:scale-110"
            >
              <Star
                size={25}
                className={
                  value <= rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="reviewComment"
          className="text-sm font-medium"
        >
          Your Review
        </label>

        <textarea
          id="reviewComment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Share your experience with this product..."
          required
          maxLength={1000}
          rows={4}
          className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-brand-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-accent"
      >
        Submit Review
      </button>
    </form>
  );
}
