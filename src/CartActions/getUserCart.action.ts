"use server";
import getMyToken from "@/getMyToken";

export default async function getLoggedUserCart() {
  const token = String(await getMyToken()); // تحويل صريح لنص
  if (!token) {
    throw new Error("You must be logged in to view cart");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "GET",
    headers: {
      token: token, // النوع الآن string
      "Content-Type": "application/json",
    },
  });

  const payload = await res.json();
  return payload;
}
