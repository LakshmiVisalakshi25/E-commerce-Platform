"use client";

import useSWR from "swr";
import fetcher from "@/lib/fetcher";
import { Product } from "@/types/product";

export default function useProducts() {
  const { data, error, isLoading } = useSWR<Product[]>(
    "https://fakestoreapi.com/products",
    fetcher
  );

  return {
    products: data,
    error,
    isLoading,
  };
}