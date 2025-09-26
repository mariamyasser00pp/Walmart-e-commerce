import { Brand } from "@/types/brand.type";

export default async function getBrands(): Promise<Brand[]> {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
    method: "GET",
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch brands");
  }

  const json = await res.json();
  
  const brands: Brand[] = json.data;
  return brands;
}
