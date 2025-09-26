import React from "react";
import Link from "next/link";
import Image from "next/image";

interface Category {
  _id: string;
  name: string;
  image: string;
}

export default async function CategoriesPage() {
  // 🟢 نجيب البيانات من الـ API
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
    cache: "no-store", // دايمًا أحدث داتا
  });

  const data = await res.json();
  const categories: Category[] = data.data;

  return (
    <div className="container w-[80%] mx-auto py-10">
      <h1 className="text-center text-3xl font-bold text-pink-600 mb-8">
        Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            href={`/categories/${cat._id}`}
            className="block border rounded-xl shadow-md hover:shadow-lg transition p-4 text-center"
          >
            <div className="relative w-full h-40 mb-4">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <h2 className="text-lg font-semibold">{cat.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
