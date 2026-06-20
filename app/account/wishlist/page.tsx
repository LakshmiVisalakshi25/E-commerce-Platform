"use client";

import ProductCard
from "@/components/ProductCard";

import { useWishlistStore }
from "@/store/wishlistStore";

export default function WishlistPage() {
  const items =
    useWishlistStore(
      (state) => state.items
    );

  return (
    <main className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Wishlist
      </h1>

      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-6
        "
      >
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </main>
  );
}