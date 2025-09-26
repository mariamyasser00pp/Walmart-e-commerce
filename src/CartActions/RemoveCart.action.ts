"use server";
import getMyToken from "@/getMyToken";

export default async function removeFromCart(id: string) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("User not logged in");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "DELETE",
    headers: {
      token: String(token), // تحويل token لنص لو لزم
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  console.log(payload);
  return payload;
}
