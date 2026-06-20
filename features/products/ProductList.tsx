import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/services/productService";

interface Props {
  category?: string;
  sort?: string;
}

export default async function ProductList({
  category,
  sort,
}: Props) {
  let products = await getProducts();

  if (category) {
    products = products.filter(
      (product) =>
        product.category.toLowerCase() ===
        category.toLowerCase()
    );
  }

  if (sort === "price-asc") {
    products.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-desc") {
    products.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    products.sort(
      (a, b) =>
        b.rating.rate - a.rating.rate
    );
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
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}