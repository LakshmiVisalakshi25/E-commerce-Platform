import Link from "next/link";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="border rounded-lg p-4 hover:shadow-lg transition cursor-pointer h-full">

        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain"
        />

        <h2 className="mt-4 font-semibold line-clamp-2">
          {product.title}
        </h2>

        <p className="mt-2 text-green-600 font-bold">
          ${product.price}
        </p>

        <p className="text-sm text-gray-500">
          ⭐ {product.rating.rate}
        </p>

      </div>
    </Link>
  );
}