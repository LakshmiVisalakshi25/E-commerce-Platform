import Hero from "@/components/Hero";
import ProductGrid from "@/features/products/ProductGrid";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto p-8">
      <Link
  href="/account"
  className="
  bg-green-600
  text-white
  px-4
  py-2
  rounded
  ml-4
  "
>
  Account
</Link>
      <Link
  href="/cart"
  className="
  bg-black
  text-white
  px-4
  py-2
  rounded
  inline-block
  mb-4
  "
>
  Cart
</Link>
<Link
  href="/products"
  className="
  bg-blue-600
  text-white
  px-4
  py-2
  rounded
  ml-4
  "
>
  Products
</Link>
      <Hero />
    <SearchBar />
      <h2 className="text-3xl font-bold mb-6">
        Featured Products
      </h2>

      <ProductGrid />
    </main>
  );
}