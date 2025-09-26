import { Product } from "@/types/product";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import getproducts from "@/api/products.api";
import AddBtn from "@/app/_components/AddBtn/AddBtn";
import Link from "next/link";
import Image from "next/image";

export default async function Products() {
  const data: Product[] = await getproducts(); // ✅ const بدل let

  return (
    <div className="container w-[80%] mx-auto">
      <h1 className="text-center text-3xl font-bold mt-4 text-pink-600">
        Our Products
      </h1>
      <div className="flex flex-wrap">
        {data.map((currentproduct: Product) => (
          <div
            className="w-full md:w-1/2 lg:w-1/4 xl:w-1/5"
            key={currentproduct.id}
          >
            <div className="p-4">
              <Card className="group flex flex-col justify-between h-[350px] lg:h-[400px] overflow-hidden transition duration-300 shadow-md hover:shadow-xl rounded-xl">
                <Link href={`/products/${currentproduct.id}`}>
                  <CardHeader className="p-0">
                    <CardTitle>
                      <Image
                        src={currentproduct.imageCover}
                        alt={currentproduct.title}
                        width={200}   // ✅ أصغر من الأول
                        height={200}
                        className="w-full h-40 object-contain transition-transform duration-300 group-hover:scale-105 mx-auto"
                      />
                    </CardTitle>
                    <CardDescription className="truncate text-sm text-gray-500 px-2">
                      {currentproduct.category.name}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-2">
                    <p className="text-base font-medium line-clamp-2">
                      {currentproduct.title}
                    </p>
                  </CardContent>

                  <CardFooter className="px-2 mt-auto">
                    <div className="flex justify-between items-center w-full text-sm">
                      <span>
                        {currentproduct.price}{" "}
                        <span className="text-pink-700">EGP</span>
                      </span>
                      <span>
                        {currentproduct.ratingsAverage}{" "}
                        <i className="fas fa-star text-yellow-400"></i>
                      </span>
                    </div>
                  </CardFooter>
                </Link>

                <div className="px-2 pb-2">
                  <AddBtn id={currentproduct.id} />
                </div>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
