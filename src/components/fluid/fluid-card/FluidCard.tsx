"use client";

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import {
  FluidGlassEffect,
  useFluidGlass,
  type FluidGlassEffectProps,
  type FluidGlassOption,
} from "@/lib/liquid-glass";
import { cn } from "@/lib/cn";

export type FluidCardSize = "sm" | "md" | "lg";

interface FluidCardContextValue {
  size: FluidCardSize;
  glassEnabled: boolean;
}

const FluidCardContext = createContext<FluidCardContextValue>({
  size: "md",
  glassEnabled: true,
});

const CARD_PADDING: Record<FluidCardSize, string> = {
  sm: "p-4 gap-2.5",
  md: "p-5 gap-3.5",
  lg: "p-6 gap-4",
};

const TITLE_SIZE: Record<FluidCardSize, string> = {
  sm: "text-base font-semibold tracking-tight",
  md: "text-lg font-semibold tracking-tight",
  lg: "text-xl font-semibold tracking-tight",
};

const DESC_SIZE: Record<FluidCardSize, string> = {
  sm: "text-xs leading-relaxed",
  md: "text-sm leading-relaxed",
  lg: "text-sm leading-relaxed",
};

export interface FluidCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    FluidGlassEffectProps {
  /** Selects the Fluid Glass optical material preset, or `"none"` for a crisp solid card. */
  variant?: FluidGlassOption;
  /** Spacing density inside the card (default `"md"`). */
  size?: FluidCardSize;
  children?: ReactNode;
}

/**
 * Composable UI card powered by the reusable Fluid Glass optical material system.
 * Switch seamlessly between `"prism-warp"`, `"deep-dome"`, `"clear-crystal"`,
 * `"frost-veil"`, and `"none"` in a single prop.
 */
export const FluidCard = forwardRef<HTMLDivElement, FluidCardProps>(
  function FluidCard(
    {
      variant = "frost-veil",
      bevel,
      displacement,
      blur,
      dispersion,
      tint,
      tintColor,
      rim,
      shadow,
      roundness,
      cornerRadius,
      squircle,
      backdrop,
      cacheBackdrop = true,
      live = false,
      disabled = false,
      size = "md",
      className,
      style,
      children,
      ...rest
    },
    forwardedRef,
  ) {
    const cardRef = useRef<HTMLDivElement | null>(null);
    const explicitRoundness = roundness ?? cornerRadius;
    const [measuredMinSide, setMeasuredMinSide] = useState(240);

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        cardRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef],
    );

    useLayoutEffect(() => {
      const el = cardRef.current;
      if (!el || explicitRoundness === undefined) return;
      const measure = () => {
        const min = Math.min(el.offsetWidth, el.offsetHeight);
        if (min > 0) setMeasuredMinSide((prev) => (prev === min ? prev : min));
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, [explicitRoundness]);

    const glass = useFluidGlass({
      variant,
      bevel,
      displacement,
      blur,
      dispersion,
      tint,
      tintColor,
      rim,
      shadow,
      roundness: explicitRoundness,
      squircle,
    });

    const clampedRoundness =
      explicitRoundness !== undefined ? Math.min(0.5, Math.max(0, explicitRoundness)) : undefined;
    const computedRadiusStyle =
      clampedRoundness !== undefined
        ? { borderRadius: Math.round(clampedRoundness * measuredMinSide) }
        : undefined;

    return (
      <FluidCardContext.Provider value={{ size, glassEnabled: glass.enabled }}>
        <div
          ref={setRefs}
          {...glass.hostAttributes}
          className={cn(
            "relative flex w-full flex-col rounded-2xl",
            !glass.enabled && "border border-border bg-surface text-fg shadow-sm",
            disabled && "pointer-events-none opacity-60",
            className,
          )}
          style={
            {
              ...computedRadiusStyle,
              ...(glass.enabled ? { backgroundColor: "transparent", ...glass.fallbackStyle } : undefined),
              ...style,
            } as CSSProperties
          }
          {...rest}
        >
          <FluidGlassEffect
            resolved={glass}
            variant={variant}
            backdrop={backdrop}
            cacheBackdrop={cacheBackdrop}
            live={live}
            disabled={disabled}
          />
          <div className={cn("relative z-10 flex w-full flex-col", CARD_PADDING[size])}>
            {children}
          </div>
        </div>
      </FluidCardContext.Provider>
    );
  },
);

export const FluidCardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function FluidCardHeader({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-1.5", className)}
        {...props}
      />
    );
  },
);

export const FluidCardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  function FluidCardTitle({ className, ...props }, ref) {
    const { size } = useContext(FluidCardContext);
    return (
      <h3
        ref={ref}
        className={cn(TITLE_SIZE[size], className)}
        {...props}
      />
    );
  },
);

export const FluidCardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(function FluidCardDescription({ className, ...props }, ref) {
  const { size, glassEnabled } = useContext(FluidCardContext);
  return (
    <p
      ref={ref}
      className={cn(
        DESC_SIZE[size],
        glassEnabled ? "opacity-80" : "text-fg-muted",
        className,
      )}
      {...props}
    />
  );
});

export const FluidCardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function FluidCardContent({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-2 text-sm", className)}
        {...props}
      />
    );
  },
);

export const FluidCardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function FluidCardFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-between gap-3 pt-1", className)}
        {...props}
      />
    );
  },
);

export default FluidCard;
