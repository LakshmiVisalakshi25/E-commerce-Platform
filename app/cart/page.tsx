"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const {
    items,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCartStore();

  const total = items.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {items.length === 0 && (
        <p>Cart is empty.</p>
      )}

      {items.map((item) => (
        <div
          key={item.id}
          className="
            border
            p-4
            mb-4
            flex
            justify-between
            items-center
          "
        >
          <div>
            <h2>{item.title}</h2>

            <p>
              ${item.price}
            </p>
          </div>

          <div className="flex gap-2 items-center">
            <button
              onClick={() =>
                decreaseQty(item.id)
              }
              className="border px-2 py-1 rounded"
            >
              -
            </button>

            <span>
              {item.quantity}
            </span>

            <button
              onClick={() =>
                increaseQty(item.id)
              }
              className="border px-2 py-1 rounded"
            >
              +
            </button>

            <button
              onClick={() =>
                removeFromCart(item.id)
              }
              className="
                bg-red-600
                text-white
                px-3
                py-1
                rounded
              "
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-8">
        Total: ${total.toFixed(2)}
      </h2>

      {items.length > 0 && (
        <Link
          href="/checkout"
          className="
            inline-block
            mt-4
            bg-green-600
            text-white
            px-6
            py-3
            rounded
          "
        >
          Proceed To Checkout
        </Link>
      )}
    </main>
  );
}