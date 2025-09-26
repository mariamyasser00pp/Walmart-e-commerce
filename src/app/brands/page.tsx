import React from "react";
import Link from "next/link";
import Image from "next/image";
import getBrands from "@/api/brands.api";
import { Brand } from "@/types/brand.type";

export default async function BrandsPage() {
  const brands: Brand[] = await getBrands();

  return (
    <div className="container w-[80%] mx-auto py-10">
      <h1 className="text-center text-3xl font-bold text-pink-600 mb-8">
        Brands
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/products?brand=${brand._id}`}
            className="block border rounded-xl shadow-md hover:shadow-lg transition p-4 text-center"
          >
            {brand.image && (
              <Image
                src={brand.image}
                alt={brand.name}
                width={400}
                height={160}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            )}
            <h2 className="text-lg font-semibold">{brand.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
