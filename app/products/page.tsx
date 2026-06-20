import ProductFilters from "@/components/ProductFilters";
import ProductList from "@/features/products/ProductList";

interface Props {
  searchParams: Promise<{
    category?: string;
    sort?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  return (
    <main className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Products
      </h1>

      <ProductFilters />

      <ProductList
        category={params.category}
        sort={params.sort}
      />

    </main>
  );
}