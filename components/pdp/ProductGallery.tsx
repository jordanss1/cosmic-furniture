"use client";

import { useState } from "react";
import type {
  ProductImages,
  ProductMediaItem,
} from "@/types/product";
import ProductGalleryTrack from "./ProductGalleryTrack";
import ProductThumbnails from "./ProductThumbnails";

type ProductGalleryProps = {
  images: ProductImages;
  videos: string[];
  name: string;
};

const ProductGallery = ({ images, videos, name }: ProductGalleryProps) => {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);

  const galleryImages =
    images.images.length > 0 ? images.images : [images.defaultImage];

  const media: ProductMediaItem[] = [
    ...galleryImages.map((src) => ({ type: "image" as const, src })),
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
