export default async function getCategoryById(id: string) {
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
    {
      method: "GET",
      next: { revalidate: 60 }, // ISR
    }
  );

  if (!response.ok) throw new Error("Failed to fetch category");

  const { data } = await response.json();
  return data;
}
