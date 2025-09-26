"use server";
import getMyToken from "@/getMyToken";

export default async function updateCartQuant(id: string, count: string) {
  const token = await getMyToken();
  if (!token) throw new Error("Login First");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "PUT",
    headers: {
      token: String(token), // تحويل token لنص لتجنب مشاكل النوع
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
  });

  const payload = await res.json();
  return payload;
}
