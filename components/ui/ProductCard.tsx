"use client";

import { useState } from "react";
import Image from "next/image";
import type { DisplayProduct } from "@/types";
import { HeartIcon, EyeIcon } from "@/components/ui/Icons";
import StarRating from "@/components/ui/StarRating";

type ProductCardProps = {
  product: DisplayProduct;
  className?: string;
};

export default function ProductCard({ product, className = "shrink-0 w-56" }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className={className}>
      <div className="relative bg-surface rounded-sm aspect-square overflow-hidden group cursor-pointer">
        {/* Action icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={() => setWishlisted(!wishlisted)}
            className={`bg-white rounded-full p-1.5 shadow-sm transition-colors ${wishlisted ? "text-primary" : "text-black hover:text-primary"}`}
            aria-label="Add to wishlist"
          >
            <HeartIcon filled={wishlisted} className="w-4 h-4" />
          </button>
          <button
            className="bg-white rounded-full p-1.5 shadow-sm text-black hover:text-primary transition-colors"
            aria-label="Quick view"
          >
            <EyeIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Product image */}
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            sizes="224px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6">
            <p className="text-[11px] text-center text-muted font-medium leading-tight select-none">
              {product.name}
            </p>
          </div>
        )}

        {/* Add to cart — slides up on group hover */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-black text-white text-sm py-2.5 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-200 z-10"
        >
          {added ? "Added!" : "Add To Cart"}
        </button>
      </div>

      <div className="mt-3 px-0.5">
        <h3 className="font-medium text-sm text-black line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-primary font-semibold mt-1">{product.priceLabel}</p>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
      </div>
    </div>
  );
}
