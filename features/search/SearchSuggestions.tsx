"use client";

import { Product } from "@/types/product";

interface Props {
  products: Product[];
  query: string;
}

export default function SearchSuggestions({
  products,
  query,
}: Props) {
  if (!query) return null;

  const suggestions = products
    .filter((p) =>
      p.title
        .toLowerCase()
        .includes(query.toLowerCase())
    )
    .slice(0, 5);

  return (
    <div
      className="
      absolute
      bg-white
      border
      w-full
      z-10
      "
    >
      {suggestions.map((item) => (
        <div
          key={item.id}
          className="p-2"
        >
          {item.title}
        </div>
      ))}
    </div>
  );
}