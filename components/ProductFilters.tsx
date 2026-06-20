"use client";

import { useRouter } from "next/navigation";

export default function ProductFilters() {
  const router = useRouter();

  const handleCategory = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const category = e.target.value;

    router.push(
      `/products?category=${category}`
    );
  };

  const handleSort = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const sort = e.target.value;

    router.push(`/products?sort=${sort}`);
  };

  return (
    <div className="flex gap-4 mb-8">

      <select
        onChange={handleCategory}
        className="border p-2"
      >
        <option value="">
          Category
        </option>

        <option value="electronics">
          Electronics
        </option>

        <option value="jewelery">
          Jewelry
        </option>

        <option value="men's clothing">
          Men's Clothing
        </option>

        <option value="women's clothing">
          Women's Clothing
        </option>
      </select>

      <select
        onChange={handleSort}
        className="border p-2"
      >
        <option value="">
          Sort By
        </option>

        <option value="price-asc">
          Price Low To High
        </option>

        <option value="price-desc">
          Price High To Low
        </option>

        <option value="rating">
          Rating
        </option>
      </select>

    </div>
  );
}