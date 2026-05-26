"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./CarouselArrowButton";
import {
  CarouselCard,
  CarouselCardHeader,
  CarouselCardContent,
  CarouselCardFooter,
} from "./CarouselCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CarouselItemData {
  name: string;
  img: string;
  content: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

interface CarouselProps {
  data: CarouselItemData[];
}

const Carousel = ({ data = [] }: CarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    duration: 40,
    align: "start",
    slidesToScroll: "auto",
  });

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  if (!data || data.length === 0) {
    return (
      <div className="w-full text-center py-10 text-fg-muted">
        No carousel items to display.
      </div>
    );
  }

  return (
    <main className="bg-canvas flex justify-center items-center w-full">
      <div className="w-full max-w-6xl px-8 lg:px-12 relative">
        <div
          className="overflow-hidden w-full flex items-stretch"
          ref={emblaRef}
        >
          <div className="flex w-full">
            {data.map((item, index) => (
              <div
                key={index}
                className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.3333%] flex px-2"
              >
                <CarouselCard>
                  <CarouselCardHeader imgSrc={item.img} imgAlt={item.name} />

                  <CarouselCardContent
                    title={item.name}
                    description={item.content}
                  />
                  <CarouselCardFooter
                    buttonText={item.buttonText}
                    onButtonClick={item.onButtonClick}
                  />
                </CarouselCard>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Arrow Button Component */}
        <PrevButton
          onClick={onPrevButtonClick}
          disabled={prevBtnDisabled}
          className={cn(
            "max-lg:hidden cursor-pointer absolute top-1/2 -translate-y-1/2 -left-1 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-primary hover:bg-primary-hover shadow-lg hover:scale-105 transition-all duration-200 disabled:hidden ml-2",
          )}
          aria-label="Previous slide"
        >
          <ArrowLeft className="w-5 h-5 text-fg" />
        </PrevButton>

        {/* Next Arrow Button Component */}
        <NextButton
          onClick={onNextButtonClick}
          disabled={nextBtnDisabled}
          className={cn(
            "max-lg:hidden cursor-pointer absolute top-1/2 -translate-y-1/2 -right-1 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-primary hover:bg-primary-hover shadow-lg hover:scale-105 transition-all duration-200 disabled:hidden mr-2",
          )}
          aria-label="Next slide"
        >
          <ArrowRight className="w-5 h-5 text-fg" />
        </NextButton>
      </div>
    </main>
  );
};

export default Carousel;
