// src/app/_components/Categoryslider/Categoryslider.tsx
"use client";
import React, { useEffect, useState } from 'react';
import AllCategory from '@/api/AllCategory';
import CategorySwiper from '../CategorySwiper/CategorySwiper';

// تعريف النوع بما يتوافق مع CategorySwiper
export interface Category {
  _id: string;
  name: string;
  image: string;
}

// نوع الاستجابة من API
interface CategoryAPIResponse {
  _id?: string;
  id?: string;
  name: string;
  image?: string;
}

export default function Categoryslider() {
  const [data, setData] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res: CategoryAPIResponse[] = await AllCategory();
        const categories: Category[] = res.map(cat => ({
          _id: cat._id || cat.id || "",
          name: cat.name,
          image: cat.image || "",
        }));
        setData(categories);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center py-4">Loading categories...</p>;
  }

  return <CategorySwiper data={data} />;
}
