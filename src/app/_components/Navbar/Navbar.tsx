"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useContext, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { ShoppingCart, Heart, Menu, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CartContext } from "@/context/CartContext";

export default function Navbar() {
  const { data: session } = useSession();
  const path = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const context = useContext(CartContext);
  const numberOfCartItem = context?.numberOfCartItem ?? 0;

  function logout() {
    signOut({ callbackUrl: "/login" });
  }

  return (
    <nav className="bg-pink-600 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <div className="font-bold text-xl sm:text-2xl flex items-center gap-2">
          <Link href="/">
            <i className="fa-solid fa-cart-shopping"></i> Walmart
          </Link>
        </div>

        {/* Center links - desktop only */}
        <div className="hidden lg:flex flex-1 justify-center">
          <ul className="flex gap-6 text-sm xl:text-base">
            <li>
              <Link className={path === "/" ? "font-bold underline" : ""} href="/">
                Home
              </Link>
            </li>
            {session && (
              <li>
                <Link className={path === "/cart" ? "font-bold underline" : ""} href="/cart">
                  Cart
                </Link>
              </li>
            )}
            <li>
              <Link className={path === "/products" ? "font-bold underline" : ""} href="/products">
                Products
              </Link>
            </li>
            <li>
              <Link className={path === "/catogories" ? "font-bold underline" : ""} href="/catogories">
                Catogories
              </Link>
            </li>
            <li>
              <Link className={path === "/brands" ? "font-bold underline" : ""} href="/brands">
                Brands
              </Link>
            </li>
          </ul>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4 text-sm sm:text-base">
          {!session ? (
            <>
              <Link href="/register">Register</Link>
              <Link href="/login">Login</Link>
            </>
          ) : (
            <>
              <button className="relative">
                {numberOfCartItem > 0 && (
                  <Badge
                    variant="default"
                    className="absolute top-[-8px] right-[-8px] text-xs"
                  >
                    {numberOfCartItem}
                  </Badge>
                )}
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button>
                <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <span className="cursor-pointer hover:underline" onClick={logout}>
                Signout
              </span>
              <span className="hidden sm:inline font-bold capitalize">
                Welcome {session?.user?.name}
              </span>
            </>
          )}
        </div>

        {/* Burger menu (mobile) */}
        <button
          className="lg:hidden text-white ml-3"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-pink-700 px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm sm:text-base">
            <li>
              <Link href="/">Home</Link>
            </li>
            {session && (
              <li>
                <Link href="/cart">Cart</Link>
              </li>
            )}
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/catogories">Catogories</Link>
            </li>
            <li>
              <Link href="/brands">Brands</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
