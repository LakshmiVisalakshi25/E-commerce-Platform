import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/services/productService";

interface Props {
  query: string;
}

export default async function SearchResults({
  query,
}: Props) {
  const products = await getProducts();

  const results = products.filter(
    (product) =>
      product.title
        .toLowerCase()
        .includes(query.toLowerCase())
  );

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
      {results.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}