"use client";

import BlogCard from "./BlogCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
const BlogSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const blogData = [
    {
      title: "Get Some Sleep",
      image: "/person.jpg",
      description: "Sleep improves memory and overall recovery.",
    },
    {
      title: "Eat Healthy",
      image: "/person.jpg",
      description: "Sleep improves memory and overall recovery.",
    },
    {
      title: "Exercise Regularly",
      image: "/person.jpg",
      description: "Sleep improves memory and overall recovery.",
    },
    {
      title: "Manage Stress",
      image: "/person.jpg",
      description: "Sleep improves memory and overall recovery.",
    },
    {
      title: "Stay Hydrated",
      image: "/person.jpg",
      description: "Sleep improves memory and overall recovery.",
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between mt-8 mx-8">
        <p className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          From The Blog
        </p>
        <div className="flex gap-4  ">
          <button
            id="prev-btn"
            className="w-10 h-10 rounded-full bg-gray-400 hover:bg-gray-300 flex items-center justify-center"
          >
            <ArrowLeft size={18} color="white" />
          </button>
          <button
            id="next-btn"
            className="w-10 h-10 rounded-full bg-gray-400  hover:bg-gray-300 flex items-center justify-center "
          >
            <ArrowRight size={18} color="white" />
          </button>
        </div>
      </div>
      <div className="mt-8 px-8">
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: "#prev-btn",
            nextEl: "#next-btn",
          }}
          loop={true}
          spaceBetween={20}
          slidesPerView={3.5}
          breakpoints={{
            0: { slidesPerView: 1.5 },
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5 },
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {blogData.map((item, index) => (
            <SwiperSlide key={index}>
              <BlogCard
                title={item.title}
                image={item.image}
                isActive={index === activeIndex}
                description={
                  item.description ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default BlogSlider;
