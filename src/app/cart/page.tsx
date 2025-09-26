"use client";
import React, { useEffect, useState, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import { CartProductType } from "@/types/cart.type";
import clearCart from "@/CartActions/clearCart.action";
import getLoggedUserCart from "@/CartActions/getUserCart.action";
import removeFromCart from "@/CartActions/RemoveCart.action";
import updateCartQuant from "@/CartActions/updateCartQuant.action";
import { toast } from "sonner";

export default function Cart() {
  const [products, setProducts] = useState<CartProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removeDisabled, setRemoveDisabled] = useState(false);
  const [updateDisabled, setUpdateDisabled] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [total, setTotal] = useState(0);
  const [cartId, setcartId] = useState("");
  const context = useContext(CartContext);
  const numberOfCartItem = context?.numberOfCartItem ?? 0;
  const setnumberOfCartItem = context?.setnumberOfCartItem ?? (() => {});

  // Fetch cart
  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      console.log("cart response:", res);
      if (res.status === "success") {
        setTotal(res.data.totalCartPrice);
        setcartId(res.cartId);
        setProducts(res.data.products);
        setIsLoading(false);

        const sum = res.data.products.reduce(
          (acc: number, product: CartProductType) => acc + product.count,
          0
        );
        setnumberOfCartItem(sum);
      }
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  }

  // Delete product
  async function deleteProduct(id: string) {
    setRemoveDisabled(true);
    setUpdateDisabled(true);

    const res = await removeFromCart(id);
    if (res.status === "success") {
      setProducts(res.data.products);
      toast.success("Product removed from cart", { position: "top-center", duration: 3000 });

      const sum = res.data.products.reduce((acc: number, product: CartProductType) => acc + product.count, 0);
      setnumberOfCartItem(sum);
    } else {
      toast.error("Failed to remove product", { position: "top-center", duration: 3000 });
    }

    setRemoveDisabled(false);
    setUpdateDisabled(false);
  }

  // Update product quantity
  async function updateProduct(id: string, count: string, sign: string) {
    setCurrentId(id);
    setLoadingUpdate(true);
    setUpdateDisabled(true);
    setRemoveDisabled(true);

    const res = await updateCartQuant(id, count);
    if (res.status === "success") {
      setProducts(res.data.products);
      toast.success("Product quantity updated successfully ❤", { position: "top-center", duration: 3000 });

      if (sign === "+") setnumberOfCartItem(numberOfCartItem + 1);
      else if (sign === "-") setnumberOfCartItem(numberOfCartItem - 1);

      await getUserCart();
    } else {
      toast.error("Failed to update product quantity 😢", { position: "top-center", duration: 3000 });
    }

    setLoadingUpdate(false);
    setUpdateDisabled(false);
    setRemoveDisabled(false);
  }

 
// Clear cart
async function clear() {
  try {
    const res = await clearCart();
    console.log("clear response:", res);

    if (res.message === "success") {
      await getUserCart(); // ✅ عشان يحدث بيانات الكارت بعد المسح
      toast.success("Cart cleared successfully 🛒", { 
        position: "top-center", 
        duration: 3000 
      });
    } else {
      toast.error(res.message || "Failed to clear cart", { 
        position: "top-center", 
        duration: 3000 
      });
    }
  } catch (err: unknown) {
    console.error("Error clearing cart:", err);

    if (err instanceof Error) {
      toast.error(err.message, { 
        position: "top-center", 
        duration: 3000 
      });
    } else {
      toast.error("Error clearing cart", { 
        position: "top-center", 
        duration: 3000 
      });
    }
  }
}


  useEffect(() => {
    getUserCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) {
    return <h1 className="text-center my-12 text-2xl font-bold text-pink-800">Loading...</h1>;
  }

  return (
    <>
      {products?.length > 0 ? (
        <div className="w-2/3 mx-auto my-10">
          <h1 className="text-center my-5 text-2xl font-bold text-pink-800">
            My Cart - Total: {total} EGP
          </h1>

          <Button
            type="button"
            className="mb-5 bg-pink-800 hover:bg-pink-900 text-white font-bold py-2 px-4 rounded cursor-pointer"
            onClick={clear}
          >
            Refresh Cart
          </Button>

          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th className="px-16 py-3">Image</th>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Qty</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.product.id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="p-4">
                      <Image
                        src={product.product.imageCover}
                        alt={product.product.title}
                        width={128}
                        height={128}
                        className="w-16 md:w-32 max-w-full max-h-full"
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <button
                          disabled={updateDisabled}
                          onClick={() =>
                            updateProduct(product.product.id, `${product.count - 1}`, "-")
                          }
                          className="disabled:bg-slate-600 disabled:p-2 disabled:rounded-2xl disabled:text-white inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full"
                        >
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 2"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M1 1h16"
                            />
                          </svg>
                        </button>

                        <div>
                          {product.product.id === currentId && loadingUpdate ? (
                            <i className="fas fa-spinner fa-spin"></i>
                          ) : (
                            <span className="text-gray-900 dark:text-white">{product.count}</span>
                          )}
                        </div>

                        <button
                          disabled={updateDisabled}
                          onClick={() =>
                            updateProduct(product.product.id, `${product.count + 1}`, "+")
                          }
                          className="disabled:bg-slate-600 disabled:p-2 disabled:rounded-2xl disabled:text-white inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full"
                        >
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 18"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 1v16M1 9h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.price * product.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button
                        disabled={removeDisabled}
                        onClick={() => deleteProduct(product.product.id)}
                        className="text-red-600 font-bold cursor-pointer"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link 
            href={`/checkout/${cartId}`} 
            className="mt-5 bg-pink-800 hover:bg-pink-900 text-white font-bold py-2 px-4 rounded w-full block text-center"
          >
            CheckOut Now
          </Link>
        </div>
      ) : (
        <h1 className="text-center my-12 text-2xl font-bold">No products in cart</h1>
      )}
    </>
  );
}
