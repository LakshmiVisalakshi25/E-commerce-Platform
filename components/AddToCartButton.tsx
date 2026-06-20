"use client";

import { Product } from "@/types/product";
import { useCartStore } from "@/store/cartStore";

interface Props {
  product: Product;
}

export default function AddToCartButton({
  product,
}: Props) {
  const addToCart =
    useCartStore((state) => state.addToCart);

  return (
    <button
      onClick={() => addToCart(product)}
      className="
      mt-8
      bg-black
      text-white
      px-6
      py-3
      rounded
      "
    >
      Add To Cart
    </button>
  );
}