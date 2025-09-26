import { Category } from "@/types/category.type";
import getCategoryById from "@/api/categories.api";
import Image from "next/image";

interface Props {
  params: { id: string };
}

export default async function CategoryPage({ params }: Props) {
  const category: Category = await getCategoryById(params.id);

  return (
    <div className="container w-[80%] mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center text-pink-600 mb-6">
        {category.name}
      </h1>

      <div className="flex flex-col items-center gap-4">
        <div className="relative w-[300px] h-[200px]">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-contain rounded-lg shadow-md"
            sizes="300px"
          />
        </div>
        <p className="text-gray-500">Slug: {category.slug}</p>
        <p className="text-gray-400 text-sm">
          Created at: {new Date(category.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
