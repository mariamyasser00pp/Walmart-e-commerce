"use client";

import React, { useTransition } from "react";
import { Button } from "@/components/ui/button";
import AddToCart from "@/CartActions/AddToCart.action";
import { toast } from "sonner";

export default function AddBtn({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    startTransition(async () => {
      const res = await AddToCart(id);

      if (res.status === "success") {
        toast.success(res.message || "✅ Product added to cart", {
          position: "top-center",
          duration: 3000,
        });
      } else {
        toast.error(res.message || "❌ Error adding to cart", {
          position: "top-center",
          duration: 3000,
        });
      }
    });
  };

  return (
    <Button
      onClick={handleAdd}
      disabled={isPending}
      className="bg-pink-700 hover:bg-pink-800 text-white font-bold cursor-pointer"
    >
      {isPending ? "Adding..." : "Add to Cart"}
    </Button>
  );
}
