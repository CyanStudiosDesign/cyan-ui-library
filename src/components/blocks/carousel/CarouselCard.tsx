import React from "react";

interface CarouselCardProps {
  name: string;
  img: string;
  content: string;
}

const CarouselCard = ({ name, img, content }: CarouselCardProps) => {
  return (
  
    <div className="h-full w-full flex flex-col bg-surface rounded-lg text-fg overflow-hidden shadow-sm">
      <div className="flex justify-center items-center p-6 shrink-0">
        <img
          src={img}
          alt=""
          className="h-40 w-40 object-cover text-center bg-info-strong rounded-full"
        />
      </div>

      
      <div className="flex flex-col flex-1 border-border border-t-2 gap-6 p-6 justify-between">
    
        <div className="flex flex-col gap-4">
          <h3 className="text-lg text-center font-medium tracking-tight">
            {name}
          </h3>

          <p className="text-sm text-fg-muted text-center font-normal line-clamp-3">
            {content}
          </p>
        </div>

       
        <button className="cursor-pointer py-3 px-4 text-base font-medium rounded-md bg-primary hover:bg-primary-hover transition-colors w-full">
          Read More
        </button>
      </div>
    </div>
  );
};

export default CarouselCard;