import AddToCartButton from "@/components/AddToCartButton";
import {
  getProduct,
  getProducts,
} from "@/services/productService";
import WishlistButton
from "@/components/WishlistButton";
export const revalidate = 60;
import { Metadata } from "next";

export async function generateMetadata(
{ params }: {
params: Promise<{ id: string }>;
}
): Promise<Metadata> {

const { id } = await params;

const product = await getProduct(id);

return {
title: product.title,
description: product.description,
};
}

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({
  params,
}: PageProps) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <main className="max-w-6xl mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="h-[400px] mx-auto object-contain"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="text-xl text-green-600 mt-4">
            ${product.price}
          </p>

          <p className="mt-4">
            ⭐ {product.rating.rate}
          </p>

          <p className="mt-6 text-gray-600">
            {product.description}
          </p>

          <AddToCartButton product={product} />
          <div className="mt-4">
  <WishlistButton
    product={product}
  />
</div>
        </div>
      </div>
    </main>
  );
}