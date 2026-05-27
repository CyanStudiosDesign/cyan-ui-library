import React from "react";
import { cn } from "@/lib/utils";

export const CarouselCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "h-full w-full flex flex-col bg-surface rounded-lg text-fg overflow-hidden shadow-sm",
      className
    )}
    {...props}
  />
));
CarouselCard.displayName = "CarouselCard";

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  imgSrc: string;
  imgAlt?: string;
}

export const CarouselCardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ imgSrc, imgAlt = "", className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex justify-center items-center p-6 shrink-0", className)}
      {...props}
    >
      <img
        src={imgSrc}
        alt={imgAlt}
        className="h-40 w-40 object-cover text-center bg-info-strong rounded-full"
      />
    </div>
  )
);
CarouselCardHeader.displayName = "CarouselCardHeader";

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
}

export const CarouselCardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ title, description, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col flex-1 border-border border-t-2 gap-6 p-6 justify-between",
        className
      )}
      {...props}
    >
      <div className="flex flex-col gap-4">
        <h3 className="text-lg text-center font-medium tracking-tight">{title}</h3>
        <p className="text-sm text-fg-muted text-center font-normal line-clamp-3">
          description
        </p>
      </div>
    </div>
  )
);
CarouselCardContent.displayName = "CarouselCardContent";

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  buttonText?: string;
  onButtonClick?: () => void;
}

export const CarouselCardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ buttonText, onButtonClick, className, ...props }, ref) => (
    <div ref={ref} className={cn("mt-auto w-full px-6 pb-6", className)} {...props}>
      {buttonText && (
        <button
          type="button"
          onClick={onButtonClick}
          className="cursor-pointer py-3 px-4 text-base font-medium rounded-md bg-primary hover:bg-primary-hover transition-colors w-full"
        >
          {buttonText}
        </button>
      )}
    </div>
  )
);
CarouselCardFooter.displayName = "CarouselCardFooter";