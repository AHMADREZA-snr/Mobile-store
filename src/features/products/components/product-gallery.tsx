"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  if (!images.length) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-muted">
        <p className="text-sm text-muted-foreground">No image available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
        <Image
          src={selectedImage}
          alt={`${title} product image`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          preload
          className="object-contain p-8"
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
              className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 bg-muted p-2 transition-colors ${
                isSelected
                  ? "border-brand-primary"
                  : "border-transparent hover:border-border"
              }`}
            >
              <Image
                src={image}
                alt={`${title} - image ${index + 1}`}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
