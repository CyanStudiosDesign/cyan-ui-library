"use client";

import React, {
  useState,
  createContext,
  useContext,
  useRef,
  useEffect,
  ReactNode,
  ElementType,
  ComponentProps,
} from "react";
import { cn } from "@/lib/cn";
import { GlassButton } from "@/components/blocks/glass-button";
import { DEFAULT_GLASS_TINT } from "@/lib/glass-optics";
import { useLiquidPopup } from "@/lib/liquid-popup";
import { clamp } from "@/motion/wavy";
import { ChevronRight } from "lucide-react";

interface DropdownContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  LinkComponent: ElementType;
  effect: boolean;
  glass: boolean;
  menuGlass: boolean;
  material: "clear" | "tinted";
  tint: number;
  refraction: number;
  reflection: number;
  frost: number;
  color?: string;
}

export interface DropdownProps {
  children: ReactNode;
  linkComponent?: ElementType;
  /** Liquid neck-and-snap motion. */
  effect?: boolean;
  /** Set false for no glass anywhere (plain button, solid menus). */
  glass?: boolean;
  /** Set false for solid menus while keeping the GlassButton trigger. */
  menuGlass?: boolean;
  material?: "clear" | "tinted";
  tint?: number;
  refraction?: number;
  reflection?: number;
  frost?: number;
  color?: string;
}
// Also accepts GlassButton's own props (variant, size and so on).
export type DropdownTriggerProps = Omit<
  ComponentProps<typeof GlassButton>,
  "children" | "className" | "disabled" | "type"
> & {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
};
export interface DropdownContentProps {
  children: ReactNode;
  className?: string;
}
export interface DropdownLabelProps {
  children: ReactNode;
  className?: string;
}
export interface DropdownItemProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}
export interface DropdownShortcutProps {
  children: ReactNode;
  className?: string;
}
export interface DropdownSubProps {
  children: ReactNode;
  className?: string;
  label: string;
  disabled?: boolean;
}
export interface DropdownSeparatorProps {
  className?: string;
}

const DropdownContext = createContext<DropdownContextType | undefined>(
  undefined
);

const useDropdown = () => {
  const context = useContext(DropdownContext);
  if (!context)
    throw new Error(
      "Dropdown components must be used within a <Dropdown /> provider"
    );
  return context;
};

export function Dropdown({
  children,
  linkComponent: LinkComponent = "a",
  effect = true,
  glass = true,
  menuGlass = true,
  material = "clear",
  tint = 0.55,
  refraction = 1,
  reflection = 1,
  frost = 0.4,
  color,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <DropdownContext.Provider
      value={{
        isOpen,
        setIsOpen,
        LinkComponent,
        effect,
        glass,
        menuGlass,
        material,
        tint,
        refraction,
        reflection,
        frost,
        color,
      }}
    >
      <div className="relative inline-block text-left" ref={containerRef}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export function DropdownTrigger({
  children,
  className = "",
  disabled = false,
  onClick,
  ...props
}: DropdownTriggerProps) {
  const {
    isOpen,
    setIsOpen,
    glass,
    material,
    tint,
    refraction,
    reflection,
    frost,
    color,
  } = useDropdown();

  const shared = {
    type: "button" as const,
    disabled,
    "aria-expanded": isOpen,
    "aria-haspopup": "menu" as const,
  };
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    (onClick as React.MouseEventHandler<HTMLButtonElement> | undefined)?.(
      event
    );
    if (!event.defaultPrevented) setIsOpen(!isOpen);
  };

  if (glass) {
    return (
      <GlassButton
        material={material}
        tint={tint}
        refraction={refraction}
        reflection={reflection}
        frost={frost}
        color={color}
        {...props}
        {...shared}
        onClick={toggle}
        className={className}
      >
        {children}
      </GlassButton>
    );
  }

  return (
    <button
      {...shared}
      onClick={toggle}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md bg-surface px-3 py-2 text-sm font-semibold text-fg border border-border transition-colors",
        disabled
          ? "cursor-not-allowed opacity-50 pointer-events-none"
          : "hover:bg-subtle focus-ring-visible",
        className
      )}
    >
      {children}
    </button>
  );
}

// Shared by the menu and its submenus.
function Surface({
  open,
  side,
  gap,
  className,
  children,
}: {
  open: boolean;
  side: "bottom" | "right";
  gap: number;
  className: string;
  children: ReactNode;
}) {
  const { effect, glass, menuGlass, material, tint, frost, color } =
    useDropdown();
  const { surfaceRef, fillRef, rimRef, bodyRef } = useLiquidPopup({
    open,
    side,
    gap,
    effect,
  });

  // One static material for the moving liquid and the resting menu.
  const frosted = glass && menuGlass;
  const blur = `blur(${Math.max(8, clamp(frost) * 24)}px) saturate(1.35)`;
  const look: React.CSSProperties = frosted
    ? {
        backgroundColor:
          material === "tinted"
            ? color || DEFAULT_GLASS_TINT
            : `color-mix(in srgb, ${
                color || "var(--color-surface)"
              } ${Math.round(clamp(tint) * 100)}%, transparent)`,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
      }
    : { backgroundColor: "var(--color-surface)" };

  return (
    <>
      {/* The liquid: button, neck and menu as one shape while it moves. */}
      <div
        ref={bodyRef}
        aria-hidden="true"
        style={look}
        className="pointer-events-none absolute z-[var(--z-dropdown)] hidden"
      />
      <div
        ref={surfaceRef}
        role="menu"
        style={{
          visibility: "hidden",
          isolation: "isolate",
          pointerEvents: open ? undefined : "none",
        }}
        className={cn(
          "absolute left-0 top-0 z-[var(--z-dropdown)] rounded-xl p-1.5",
          // Invisible bridge so the pointer can cross the gap to a submenu.
          side === "right" &&
            "before:absolute before:inset-y-0 before:right-full before:w-5",
          className
        )}
      >
        <div
          ref={fillRef}
          aria-hidden="true"
          style={look}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        />
        <div
          ref={rimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] border border-border shadow-[2px_4px_12px_rgba(0,0,0,0.08)]"
        />
        <div className="relative">{children}</div>
      </div>
    </>
  );
}

export function DropdownContent({
  children,
  className = "",
}: DropdownContentProps) {
  const { isOpen } = useDropdown();
  return (
    <Surface
      open={isOpen}
      side="bottom"
      gap={10}
      className={cn("w-45 max-h-[85vh]", className)}
    >
      {children}
    </Surface>
  );
}

export function DropdownLabel({
  children,
  className = "",
}: DropdownLabelProps) {
  return (
    <div
      data-emerge-item=""
      className={cn(
        "px-2 py-1.5 text-xs font-bold text-fg-muted tracking-wider uppercase",
        className
      )}
    >
      {children}
    </div>
  );
}

export function DropdownItem({
  children,
  href,
  onClick,
  className = "",
  disabled = false,
}: DropdownItemProps) {
  const { setIsOpen, LinkComponent } = useDropdown();

  const combinedStyles = cn(
    "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm text-fg transition-colors text-left",
    disabled
      ? "opacity-50 cursor-not-allowed pointer-events-none"
      : "hover:bg-subtle focus-ring-visible",
    className
  );

  const handleClick = (e: React.MouseEvent) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.();
    setIsOpen(false);
  };

  if (href && !disabled) {
    return (
      <LinkComponent
        href={href}
        className={combinedStyles}
        onClick={handleClick}
        role="menuitem"
      >
        {children}
      </LinkComponent>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={combinedStyles}
      onClick={handleClick}
      role="menuitem"
    >
      {children}
    </button>
  );
}

export function DropdownShortcut({
  children,
  className = "",
}: DropdownShortcutProps) {
  return (
    <span
      className={cn(
        "ml-auto text-xs tracking-widest text-fg-subtle font-mono",
        className
      )}
    >
      {children}
    </span>
  );
}

export function DropdownSeparator({ className = "" }: DropdownSeparatorProps) {
  return <hr className={cn("my-1 border-t border-border", className)} />;
}

export function DropdownSub({
  children,
  label,
  className = "",
  disabled = false,
}: DropdownSubProps) {
  const { isOpen } = useDropdown();
  const [isSubOpen, setIsSubOpen] = useState(false);
  const subRef = useRef<HTMLDivElement>(null);

  // Start closed the next time the main menu opens.
  if (!isOpen && isSubOpen) {
    setIsSubOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (subRef.current && !subRef.current.contains(event.target as Node)) {
        setIsSubOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="relative"
      ref={subRef}
      onMouseEnter={() => !disabled && setIsSubOpen(true)}
      onMouseLeave={() => !disabled && setIsSubOpen(false)}
    >
      <button
        type="button"
        role="menuitem"
        disabled={disabled}
        onClick={() => !disabled && setIsSubOpen(!isSubOpen)}
        aria-haspopup="true"
        aria-expanded={isSubOpen}
        className={cn(
          "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm text-fg transition-colors text-left",
          disabled
            ? "opacity-50 cursor-not-allowed pointer-events-none"
            : "hover:bg-subtle focus-ring-visible",
          className
        )}
      >
        <span>{label}</span>
        <ChevronRight className="h-4 w-4 text-fg-subtle" />
      </button>

      <Surface
        open={isSubOpen && isOpen && !disabled}
        side="right"
        gap={16}
        className="w-30 max-h-[70vh]"
      >
        {children}
      </Surface>
    </div>
  );
}
