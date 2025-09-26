"use server";
import getMyToken from "@/getMyToken";

export default async function AddToCart(id: string) {
  try {
    const token = await getMyToken();

    if (!token || typeof token !== "string") {
      return { status: "error", message: "⚠️ You must be logged in to add to cart" };
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      body: JSON.stringify({ productId: id }),
      cache: "no-store",
    });

    const payload = await res.json();

    console.log("AddToCart response 👉", payload); // 👈 اطبعي الرد هنا

    if (!res.ok) {
      return { status: "error", message: payload.message || "❌ Failed to add to cart" };
    }

    return { status: "success", data: payload };
  } catch (err) {
    return { status: "error", message: (err as Error).message };
  }
}
