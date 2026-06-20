"use client";

import { Product } from "@/types/product";
import { useWishlistStore } from "@/store/wishlistStore";

interface Props {
  product: Product;
}

export default function WishlistButton({
  product,
}: Props) {
  const addToWishlist =
    useWishlistStore(
      (state) =>
        state.addToWishlist
    );

  return (
    <button
      onClick={() =>
        addToWishlist(product)
      }
      className="
      border
      px-4
      py-2
      rounded
      mt-4
      "
    >
      ❤️ Wishlist
    </button>
  );
}