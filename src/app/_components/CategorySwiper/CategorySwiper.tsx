"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import { Autoplay } from "swiper/modules";
import Image from "next/image";

type Category = {
  _id: string;
  name: string;
  image: string;
};

type CategorySwiperProps = {
  data: Category[];
};

export default function CategorySwiper({ data }: CategorySwiperProps) {
  return (
    <div className="w-[80%] mx-auto"> {/* ✅ container 80% */}
      <h1 className="text-slate-500 my-3">Shop Popular Category</h1>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop
        spaceBetween={12} // ✅ مسافة مناسبة
        breakpoints={{
          0: { slidesPerView: 2 },     // موبايل صغير
          480: { slidesPerView: 3 },   // موبايل متوسط
          768: { slidesPerView: 4 },   // تابلت
          1024: { slidesPerView: 5 },  // لابتوب
          1280: { slidesPerView: 6 },  // شاشات كبيرة
        }}
      >
        {data.map((category) => (
          <SwiperSlide
            key={category._id}
            className="flex flex-col items-center justify-center"
          >
            {/* حجم ثابت للصورة */}
            <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] md:w-[130px] md:h-[130px] relative">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="font-bold text-center text-pink-600 mt-2 text-sm truncate w-[100px] sm:w-[120px] md:w-[130px]">
              {category.name}
            </p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
