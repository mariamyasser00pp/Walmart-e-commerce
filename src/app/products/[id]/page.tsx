import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getRelatedProduct } from '@/app/ProductCatogaryAction/relatedProduct.action';
import AddBtn from '@/app/_components/AddBtn/AddBtn'; // ✅ نفس الزرار اللي عندك

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  ratingsAverage: number;
  imageCover: string;
  category: {
    _id: string;
    name: string;
  };
};

export default async function ProductDetails({ params }: { params: { id: string } }) {
  const { id } = params;

  // Fetch main product
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  const { data }: { data: Product } = await response.json();

  if (!data) return <h1 className="text-center text-3xl font-bold my-5">No Product Found</h1>;

  // Fetch related products
  const relatedProducts = await getRelatedProduct(data.category._id);

  return (
    <div className="container w-full lg:w-[70%] mx-auto my-7">
      {/* Main Product */}
      <div className="flex flex-col lg:flex-row border rounded-lg shadow p-5 mb-10">
        <div className="lg:w-1/4 w-full">
          <Image
            src={data.imageCover}
            width={400}
            height={400}
            className="w-full h-[300px] object-cover rounded-lg shadow-md"
            alt={data.title}
          />
        </div>
        <div className="lg:w-3/4 w-full pl-5">
          <h1 className="my-4 font-bold text-3xl text-pink-600">{data.title}</h1>
          <p className="my-3">{data.description}</p>
          <p className="text-emerald-700 font-bold">{data.category.name}</p>
          <div className="flex justify-between w-full my-3">
            <span>{data.price} EGP</span>
            <span>{data.ratingsAverage} <i className="fas fa-star text-yellow-400"></i></span>
          </div>
          <AddBtn id={data._id} /> {/* ✅ زرار add to cart يشتغل */}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts?.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-5 text-center">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedProducts.map((item: Product) => (
              <div key={item._id} className="border rounded-lg shadow p-4 hover:shadow-lg transition flex flex-col justify-between">
                <Link href={`/product/${item._id}`} className="block">
                  <Image
                    src={item.imageCover}
                    width={300}
                    height={250}
                    alt={item.title}
                    className="w-full h-[200px] object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-emerald-700 font-bold">{item.price} EGP</p>
                  <p className="text-sm text-gray-500">{item.category.name}</p>
                </Link>
                <AddBtn id={item._id} /> {/* ✅ زرار يشتغل */}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
