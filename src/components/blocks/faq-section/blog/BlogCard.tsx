import React from "react";
import Image from "next/image";
interface BlogCardProps {
  title: string;
  image: string;
  isActive: boolean;
  description: string;
}
const BlogCard = ({ title, image, isActive, description }: BlogCardProps) => {
  return (
    <div
      className={`relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 transform
  ${isActive ? "h-[280px] " : "h-[220px] opacity-90"}`}
    >
      <Image
        src={image}
        fill
        alt="blog card"
        style={{ objectFit: "cover" }}
        loading="lazy"
        className={`object-cover transition-[transform] duration-500 ease-out ${
          isActive ? "scale-110" : "scale-100"
        }`}
      />

      {/* overlay for readability */}
      <div className="absolute inset-0 bg-black/20" />

      {/* TEXT CONTAINER */}
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-6">
        {/* TITLE */}
        <p className="text-xl text-white font-medium max-w-[45%] leading-tight">
          {title}
        </p>

        {/* DESCRIPTION */}
        {isActive && (
          <p className="text-sm text-white max-w-[50%] text-right leading-snug">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default BlogCard;
