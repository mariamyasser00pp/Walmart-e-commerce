import { Product } from "@/types/product";

export default async function getproducts(): Promise<Product[]> {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
    method: "GET",
    next: { revalidate: 60 }, // ISR
  });

  const { data } = await response.json();
  return data as Product[];
}
