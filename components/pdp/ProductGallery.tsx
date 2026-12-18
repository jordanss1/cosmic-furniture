"use client";

import { useState } from "react";
import type { ProductMediaItem } from "@/types/product";
import ProductGalleryTrack from "./ProductGalleryTrack";
import ProductThumbnails from "./ProductThumbnails";

type ProductGalleryProps = {
  images: string[];
  videos: string[];
  name: string;
};

const ProductGallery = ({ images, videos, name }: ProductGalleryProps) => {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);

  const media: ProductMediaItem[] = [
    ...images.map((src) => ({ type: "image" as const, src })),
    ...videos.map((src) => ({ type: "video" as const, src })),
  ];

  return (
    <div className="flex min-w-0 flex-col-reverse gap-2 lg:flex-1 lg:flex-row">
      <ProductThumbnails
        media={media}
        selectedIndex={selectedMediaIndex}
        onSelect={setSelectedMediaIndex}
      />
      <ProductGalleryTrack
        media={media}
        selectedIndex={selectedMediaIndex}
        onSelectedIndexChange={setSelectedMediaIndex}
        name={name}
      />
    </div>
  );
};

export default ProductGallery;
