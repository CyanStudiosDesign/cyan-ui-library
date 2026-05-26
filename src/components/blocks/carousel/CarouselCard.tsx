import React from "react";

interface CarouselCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface CarouselCardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  imgSrc: string;
  imgAlt?: string;
}

interface CarouselCardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
}

interface CarouselCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  buttonText?: string;
  onButtonClick?: () => void;
}

// --- 1. Main Wrapper Container ---
export const CarouselCard = ({ children, className = "", ...props }: CarouselCardProps) => {
  return (
    <div 
      className={`h-full w-full flex flex-col bg-surface rounded-lg text-fg overflow-hidden shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// --- 2. CarouselCardHeader  ---
export const CarouselCardHeader = ({ imgSrc, imgAlt = "", className = "", ...props }: CarouselCardHeaderProps) => {
  return (
    <div className={`flex justify-center items-center p-6 shrink-0 ${className}`} {...props}>
      <img
        src={imgSrc}
        alt={imgAlt}
        className="h-40 w-40 object-cover text-center bg-info-strong rounded-full"
      />
    </div>
  );
};

// --- 3. CarouselCardContent (Handles Title & Body Text) ---
export const CarouselCardContent = ({ title, description, className = "", ...props }: CarouselCardContentProps) => {
  return (
    <div className={`flex flex-col flex-1 border-border border-t-2 gap-6 p-6 justify-between ${className}`} {...props}>
      <div className="flex flex-col gap-4">
        <h3 className="text-lg text-center font-medium tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-fg-muted text-center font-normal line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
};

// --- 4. CarouselCardFooter (Handles the Action Button) ---
export const CarouselCardFooter = ({ buttonText, onButtonClick, className = "", ...props }: CarouselCardFooterProps) => {
  return (
    <div className={`mt-auto w-full px-6 pb-6 ${className}`} {...props}>
      <button 
        onClick={onButtonClick}
        className="cursor-pointer py-3 px-4 text-base font-medium rounded-md bg-primary hover:bg-primary-hover transition-colors w-full"
      >
        {buttonText}
      </button>
    </div>
  );
};