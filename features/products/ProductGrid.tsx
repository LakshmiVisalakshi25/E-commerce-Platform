"use client";

import ProductCard from "@/components/ProductCard";
import useProducts from "@/hooks/useProducts";

export default function ProductGrid() {
  const { products, isLoading } = useProducts();

  if (isLoading) {
    return <h2>Loading Products...</h2>;
  }

  return (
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
      {products?.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}