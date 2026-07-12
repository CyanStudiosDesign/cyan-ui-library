// components/ui/Card.tsx
"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export type CardSize = "sm" | "md" | "lg" | "xl";
export type CardVariant = "default" | "bordered" | "ghost" | "glass";
export type CardLayout = "vertical" | "horizontal";
export type CardHoverEffect = "none" | "lift" | "zoom" | "glow";

interface CardContextType {
  size: CardSize;
  layout: CardLayout;
  disabled: boolean;
}

const CardContext = React.createContext<CardContextType>({
  size: "md",
  layout: "vertical",
  disabled: false,
});

// =========================================================================
// UNIFIED STRUCTURAL VARIANT MAPS (Sizing, Radii, and Border Widths)
// =========================================================================
const containerSizeVariants: Record<CardSize, string> = {
  sm: "w-full max-w-sm rounded-radius border text-sm",
  md: "w-full max-w-md rounded-radius border",
  lg: "w-full max-w-lg rounded-radius border",
  xl: "w-full max-w-2xl rounded-radius border",
};

const mediaRadiusVariants: Record<CardSize, string> = {
  sm: "rounded-radius",
  md: "rounded-radius",
  lg: "rounded-radius",
  xl: "rounded-radius",
};

const actionSizeVariants: Record<CardSize, string> = {
  sm: "h-8 px-3 text-xs rounded-radius border",
  md: "h-10 px-4 text-sm rounded-radius border",
  lg: "h-11 px-5 text-sm rounded-radius border",
  xl: "h-12 px-6 text-base rounded-radius border",
};

const paddingVariants: Record<
  CardSize,
  { header: string; inner: string; horizontalGap: string }
> = {
  sm: {
    header: "p-3 flex flex-col space-y-1",
    inner: "p-3 pt-0",
    horizontalGap: "p-3 gap-3",
  },
  md: {
    header: "p-4 flex flex-col space-y-1.5",
    inner: "p-4 pt-0",
    horizontalGap: "p-4 gap-4",
  },
  lg: {
    header: "p-5 flex flex-col space-y-2",
    inner: "p-5 pt-0",
    horizontalGap: "p-5 gap-5",
  },
  xl: {
    header: "p-6 flex flex-col space-y-2",
    inner: "p-6 pt-0",
    horizontalGap: "p-6 gap-6",
  },
};

const surfaceVariants: Record<CardVariant, string> = {
  default: "bg-surface border-border text-fg shadow-sm",
  bordered: "bg-transparent border-border text-fg shadow-none",
  ghost: "bg-transparent border-transparent text-fg shadow-none",
  glass: "bg-surface/70 backdrop-blur-md border-border text-fg shadow-sm",
};

const hoverGlowVariants: Record<CardSize, string> = {
  sm: "hover:border-border-strong hover:ring-1 hover:ring-primary/10",
  md: "hover:border-border-strong hover:ring-2 hover:ring-primary/10",
  lg: "hover:border-border-strong hover:ring-4 hover:ring-primary/10",
  xl: "hover:border-border-strong hover:ring-4 hover:ring-primary/20",
};

const hoverVariants: Record<CardHoverEffect, string> = {
  none: "",
  lift: "hover:-translate-y-1 hover:shadow-md",
  zoom: "hover:scale-[1.015]",
  glow: "",
};

const titleVariants: Record<CardSize, string> = {
  sm: "text-base font-weight-semibold leading-tight",
  md: "text-lg font-weight-semibold leading-tight",
  lg: "text-xl font-weight-semibold leading-tight",
  xl: "text-2xl font-weight-bold leading-tight",
};

const descriptionVariants: Record<CardSize, string> = {
  sm: "text-xs text-fg-muted",
  md: "text-sm text-fg-muted",
  lg: "text-base text-fg-muted",
  xl: "text-lg text-fg-muted",
};

// ==========================================
// CARD CONTAINER
// ==========================================
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: CardSize;
  variant?: CardVariant;
  layout?: CardLayout;
  hoverEffect?: CardHoverEffect;
  isPressable?: boolean;
  disabled?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      size = "md",
      variant = "default",
      layout = "vertical",
      hoverEffect = "none",
      isPressable = false,
      disabled = false,
      ...props
    },
    ref,
  ) => {
    return (
      <CardContext.Provider value={{ size, layout, disabled }}>
        <div
          ref={ref}
          aria-disabled={disabled ? true : undefined}
          className={cn(
            "overflow-hidden transition-all duration-200 flex font-sans",
            layout === "horizontal"
              ? cn("flex-row items-center", paddingVariants[size].horizontalGap)
              : "flex-col",
            containerSizeVariants[size],
            surfaceVariants[variant],
            !disabled && hoverVariants[hoverEffect],
            !disabled && hoverEffect === "glow" && hoverGlowVariants[size],
            !disabled &&
              isPressable &&
              "cursor-pointer select-none active:scale-[0.99]",
            disabled &&
              "opacity-60 pointer-events-none select-none bg-disabled border-border-disabled shadow-none",
            className,
          )}
          {...props}
        />
      </CardContext.Provider>
    );
  },
);
Card.displayName = "Card";

// ==========================================
// CARD MEDIA / IMAGE SLOT
// ==========================================
export interface CardMediaProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  aspectRatio?: "video" | "square" | "auto";
}

const CardMedia = React.forwardRef<HTMLImageElement, CardMediaProps>(
  ({ className, aspectRatio = "video", alt = "Card media", ...props }, ref) => {
    const { size, layout, disabled } = React.useContext(CardContext);

    return (
      <div
        className={cn(
          "overflow-hidden shrink-0",
          mediaRadiusVariants[size],
          layout === "horizontal" ? "h-full w-1/3" : "w-full",
          aspectRatio === "video" && "aspect-video",
          aspectRatio === "square" && "aspect-square",
          aspectRatio === "auto" && "h-auto",
          className,
        )}
      >
        <img
          ref={ref}
          alt={alt}
          className={cn(
            "h-full w-full object-cover transition-transform duration-300",
            mediaRadiusVariants[size],
            disabled && "grayscale contrast-75 brightness-95",
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);
CardMedia.displayName = "CardMedia";

// ==========================================
// CARD HEADER
// ==========================================
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { size, layout } = React.useContext(CardContext);
  return (
    <div
      ref={ref}
      className={cn(
        layout === "horizontal"
          ? "p-0 flex flex-col space-y-1"
          : paddingVariants[size].header,
        "w-full",
        className,
      )}
      {...props}
    />
  );
});
CardHeader.displayName = "CardHeader";

// ==========================================
// CARD TITLE
// ==========================================
const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  const { size } = React.useContext(CardContext);
  return (
    <h3 ref={ref} className={cn(titleVariants[size], className)} {...props} />
  );
});
CardTitle.displayName = "CardTitle";

// ==========================================
// CARD DESCRIPTION
// ==========================================
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { size } = React.useContext(CardContext);
  return (
    <p
      ref={ref}
      className={cn(descriptionVariants[size], className)}
      {...props}
    />
  );
});
CardDescription.displayName = "CardDescription";

// ==========================================
// CARD CONTENT
// ==========================================
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { size, layout } = React.useContext(CardContext);
  return (
    <div
      ref={ref}
      className={cn(
        layout === "horizontal" ? "p-0" : paddingVariants[size].inner,
        "flex-1 w-full text-fg-muted leading-normal",
        className,
      )}
      {...props}
    />
  );
});
CardContent.displayName = "CardContent";

// ==========================================
// CARD FOOTER
// ==========================================
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { size, layout } = React.useContext(CardContext);
  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center w-full",
        layout === "horizontal" ? "p-0" : paddingVariants[size].inner,
        className,
      )}
      {...props}
    />
  );
});
CardFooter.displayName = "CardFooter";

// ==========================================
// CARD ACTION
// ==========================================
const CardAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, disabled: customButtonDisabled, ...props }, ref) => {
  const contextValue = React.useContext(CardContext);
  const isActuallyDisabled = customButtonDisabled || contextValue.disabled;

  return (
    <button
      ref={ref}
      disabled={isActuallyDisabled}
      className={cn(
        "inline-flex items-center justify-center font-weight-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 focus-ring-visible",
        "bg-primary border-primary text-primary-fg hover:bg-primary-hover hover:border-primary-hover",
        actionSizeVariants[contextValue.size],
        className,
      )}
      {...props}
    />
  );
});
CardAction.displayName = "CardAction";

export {
  Card,
  CardMedia,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
};
