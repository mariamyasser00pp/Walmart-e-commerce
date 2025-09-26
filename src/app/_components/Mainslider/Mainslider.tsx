"use client";
import React from 'react';
import img1 from "../../../../public/images/slider-image-1.jpeg";
import img2 from "../../../../public/images/slider-image-2.jpeg";
import img3 from "../../../../public/images/slider-image-3.jpeg";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay, Pagination } from 'swiper/modules';
import Image from 'next/image';

export default function Mainslider() {
  const images = [img1, img2, img3];

  return (
    <div className='container w-[90%] mx-auto my-5'>
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 1500, disableOnInteraction: false }} // سرعة أسرع
        loop={true}
        pagination={{ clickable: true }} // نقاط للتنقل
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <Image
              alt={`Slider Image ${idx + 1}`}
              src={img}
              className='object-cover w-full h-[300px] sm:h-[400px] md:h-[500px] rounded'
              priority
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
