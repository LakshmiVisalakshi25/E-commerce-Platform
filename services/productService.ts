import api from "@/lib/axios";
import { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  const response = await api.get("/products");
  return response.data;
}

export async function getProduct(
  id: string
): Promise<Product> {
  const response = await api.get(`/products/${id}`);
  return response.data;
}