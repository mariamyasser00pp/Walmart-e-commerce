"use server";
import getMyToken from "@/getMyToken";

export default async function clearCart() {
  const token = (await getMyToken()) as string | null;
  console.log("Token:", token);

  if (!token) {
    throw new Error("Login First");
  }

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "DELETE",
    headers: {
      token: token, // 🟢 هنا RouteMisr عايز header اسمه token (string)
    },
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Failed to clear cart:", res.status, text);
    throw new Error(`Failed to clear cart: ${res.status}`);
  }

  const payload = await res.json();
  return payload;
}
