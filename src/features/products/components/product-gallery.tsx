
"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export function ProductGallery({
  images,
  title,
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(
    images[0]
  );

  if (!images.length) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-muted">
        <p className="text-sm text-muted-foreground">
          No image available
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-muted p-8">
        <img
          src={selectedImage}
          alt={title}
          className="max-h-full w-full object-contain"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => {
          const isSelected = selectedImage === image;

          return (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelectedImage(image)}
              aria-label={`View image ${index + 1}`}
              aria-pressed={isSelected}
              className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border-2 bg-muted p-2 transition-colors ${
                isSelected
                  ? "border-brand-primary"
                  : "border-transparent hover:border-border"
              }`}
            >
              <img
                src={image}
                alt={`${title} - image ${index + 1}`}
                className="h-full w-full object-contain"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
