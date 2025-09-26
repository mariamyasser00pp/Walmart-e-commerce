"use client";
import getLoggedUserCart from "@/CartActions/getUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";

// Define context type
interface CartContextType {
  numberOfCartItem: number;
  setnumberOfCartItem: React.Dispatch<React.SetStateAction<number>>;
}

// Create context with default value to avoid null checks
export const CartContext = createContext<CartContextType>({
  numberOfCartItem: 0,
  setnumberOfCartItem: () => {},
});

// Props for provider
interface CartProviderProps {
  children: ReactNode;
}

export default function CartContextProvider({ children }: CartProviderProps) {
  const [numberOfCartItem, setnumberOfCartItem] = useState<number>(0);

  async function GetUserCart() {
    try {
      const res = await getLoggedUserCart(); // ✅ const بدل let
      if (res.status === "success") {
        const sum = res.data.products.reduce(
          (acc: number, product: { count: number }) => acc + product.count,
          0
        );
        setnumberOfCartItem(sum);
      }
    } catch {
      console.log("not login"); // ✅ حذف err لأنه مش مستخدم
    }
  }

  useEffect(() => {
    GetUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
