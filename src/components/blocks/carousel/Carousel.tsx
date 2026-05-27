"use client";

import React, { createContext, useContext } from "react";
import useEmblaCarousel, { UseEmblaCarouselType } from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { usePrevNextButtons } from "./CarouselArrowButton";
import { ArrowLeft, ArrowRight } from "lucide-react";


export type CarouselColumns = {
  sm?: "1" | "2";
  md?: "1" | "2" | "3";
  lg?: "1" | "2" | "3" | "4";
};

type CarouselContextProps = {
  carouselRef: UseEmblaCarouselType[0];
  api: UseEmblaCarouselType[1];
  prevBtnDisabled: boolean;
  nextBtnDisabled: boolean;
  onPrevButtonClick: () => void;
  onNextButtonClick: () => void;
  columns?: CarouselColumns; 
};

const CarouselContext = createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) throw new Error("useCarousel must be used within <Carousel />");
  return context;
}


const smMap = { "1": "basis-full", "2": "basis-1/2" };
const mdMap = { "1": "md:basis-full", "2": "md:basis-1/2", "3": "md:basis-1/3" };
const lgMap = { "1": "lg:basis-full", "2": "lg:basis-1/2", "3": "lg:basis-1/3", "4": "lg:basis-1/4" };

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  opts?: Parameters<typeof useEmblaCarousel>[0];
  plugins?: Parameters<typeof useEmblaCarousel>[1];
  columns?: CarouselColumns; 
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ opts, plugins, columns, className, children, ...props }, ref) => {
    const [carouselRef, api] = useEmblaCarousel(
      { loop: false, duration: 40, align: "start", slidesToScroll: "auto", ...opts },
      plugins
    );

    const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
      usePrevNextButtons(api);

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api,
          prevBtnDisabled,
          nextBtnDisabled,
          onPrevButtonClick,
          onNextButtonClick,
          columns, 
        }}
      >
        <main ref={ref} className={cn("bg-canvas flex justify-center items-center w-full", className)} {...props}>
          <div className="w-full px-8 lg:px-12 relative">{children}</div>
        </main>
      </CarouselContext.Provider>
    );
  }
);
Carousel.displayName = "Carousel";

const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    const { carouselRef } = useCarousel();
    return (
      <div ref={carouselRef} className="overflow-hidden w-full flex items-stretch">
        <div ref={ref} className={cn("flex w-full", className)} {...props}>{children}</div>
      </div>
    );
  }
);
CarouselContent.displayName = "CarouselContent";

const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { columns } = useCarousel();

   
    const smClass = smMap[columns?.sm || "1"];
    const mdClass = mdMap[columns?.md || "2"];
    const lgClass = lgMap[columns?.lg || "3"];

    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn(
          "min-w-0 shrink-0 grow-0 flex px-2", 
          smClass, 
          mdClass, 
          lgClass, 
          className
        )}
        {...props}
      />
    );
  }
);
CarouselItem.displayName = "CarouselItem";

const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.HTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => {
    const { prevBtnDisabled, onPrevButtonClick } = useCarousel();
    return (
      <button ref={ref} type="button" disabled={prevBtnDisabled} onClick={onPrevButtonClick} className={cn("max-lg:hidden cursor-pointer absolute top-1/2 -translate-y-1/2 -left-1 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-primary hover:bg-primary-hover shadow-lg disabled:hidden ml-2", className)} {...props}><ArrowLeft className="w-5 h-5 text-fg" /></button>
    );
  }
);
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<HTMLButtonElement, React.HTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => {
    const { nextBtnDisabled, onNextButtonClick } = useCarousel();
    return (
      <button ref={ref} type="button" disabled={nextBtnDisabled} onClick={onNextButtonClick} className={cn("max-lg:hidden cursor-pointer absolute top-1/2 -translate-y-1/2 -right-1 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-primary hover:bg-primary-hover shadow-lg disabled:hidden mr-2", className)} {...props}><ArrowRight className="w-5 h-5 text-fg" /></button>
    );
  }
);
CarouselNext.displayName = "CarouselNext";

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext };