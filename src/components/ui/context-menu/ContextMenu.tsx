"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { useLiquidPopup } from "@/lib/liquid-popup";

export interface ContextMenuProps {
  children: React.ReactNode;
  className?: string;
  /** Liquid motion from the click point. */
  effect?: boolean;
  /** Frosted glass menu. */
  glass?: boolean;
}

export interface ContextMenuContentProps {
  children: React.ReactNode;
  className?: string;
}

export type ContextMenuItemProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    /** Draws a divider below this item. */
    separator?: boolean;
  };

type MenuState = {
  open: boolean;
  x: number;
  y: number;
  id: number; // changes on every right click, so the motion restarts
  effect: boolean;
  glass: boolean;
  close: () => void;
};

const ContextMenuContext = createContext<MenuState | undefined>(undefined);

const useContextMenu = () => {
  const context = useContext(ContextMenuContext);
  if (!context)
    throw new Error("Context menu parts must be used within <ContextMenu />");
  return context;
};

export function ContextMenu({
  children,
  className,
  effect = true,
  glass = true,
}: ContextMenuProps) {
  const [menu, setMenu] = useState({ open: false, x: 0, y: 0, id: 0 });
  const close = () => setMenu((current) => ({ ...current, open: false }));

  return (
    <ContextMenuContext.Provider value={{ ...menu, effect, glass, close }}>
      <div
        tabIndex={0}
        onContextMenu={(event) => {
          event.preventDefault();
          const box = event.currentTarget.getBoundingClientRect();
          // The keyboard menu key may report no position, so use the centre.
          const fromKeyboard = event.clientX === 0 && event.clientY === 0;
          setMenu((current) => ({
            open: true,
            x: fromKeyboard ? box.left + box.width / 2 : event.clientX,
            y: fromKeyboard ? box.top + box.height / 2 : event.clientY,
            id: current.id + 1,
          }));
        }}
        className={cn(
          "flex aspect-2/1 w-full max-w-md items-center justify-center rounded-radius border-2 border-dashed border-border bg-surface text-sm text-fg-muted focus-ring-visible",
          className
        )}
      >
        {children}
      </div>
    </ContextMenuContext.Provider>
  );
}

export function ContextMenuContent(props: ContextMenuContentProps) {
  const { id } = useContextMenu();
  // Nothing to show (and no document on the server) until the first right click.
  if (id === 0) return null;
  return createPortal(<Popup key={id} {...props} />, document.body);
}

function Popup({ children, className }: ContextMenuContentProps) {
  const { open, x, y, effect, glass, close } = useContextMenu();
  const { surfaceRef, fillRef, rimRef, bodyRef } = useLiquidPopup({
    open,
    side: "bottom",
    point: true,
    effect,
  });

  const look: React.CSSProperties = glass
    ? {
        backgroundColor:
          "color-mix(in srgb, var(--color-surface) 55%, transparent)",
        backdropFilter: "blur(10px) saturate(1.35)",
        WebkitBackdropFilter: "blur(10px) saturate(1.35)",
      }
    : { backgroundColor: "var(--color-surface)" };

  useEffect(() => {
    if (!open) return;
    const surface = surfaceRef.current;
    const previous = document.activeElement as HTMLElement | null;
    surface?.focus({ preventScroll: true });

    const closeIfOutside = (event: Event) => {
      if (!surface?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", closeIfOutside);
    window.addEventListener("scroll", closeIfOutside, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      window.removeEventListener("scroll", closeIfOutside, true);
      window.removeEventListener("resize", close);
      // Hand focus back only if it is still in the menu.
      if (surface?.contains(document.activeElement))
        previous?.focus({ preventScroll: true });
    };
    // Set up once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      close();
      return;
    }
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)'
      )
    );
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    let next: number;

    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % items.length;
        break;
      case "ArrowUp":
        next = index <= 0 ? items.length - 1 : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    items[next]?.focus();
  }

  return (
    <div
      className="fixed z-50"
      style={{ left: x, top: y }}
      // Portal events still bubble to the trigger, so stop them here.
      onContextMenu={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      onClick={(event) => event.stopPropagation()}
    >
      <span aria-hidden="true" className="absolute left-0 top-0" />
      <div
        ref={bodyRef}
        aria-hidden="true"
        style={look}
        className="pointer-events-none absolute hidden"
      />
      <div
        ref={surfaceRef}
        role="menu"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        style={{ visibility: "hidden", isolation: "isolate" }}
        className={cn(
          "absolute left-0 top-0 flex w-max min-w-44 flex-col rounded-xl p-2 text-sm text-fg outline-none",
          !open && "pointer-events-none",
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
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] border border-border shadow-2xl"
        />
        {children}
      </div>
    </div>
  );
}

export function ContextMenuItem({
  children,
  className,
  onClick,
  separator,
  ...props
}: ContextMenuItemProps) {
  const { close } = useContextMenu();
  return (
    <>
      <button
        type="button"
        role="menuitem"
        {...props}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) close();
        }}
        className={cn(
          "flex w-full items-center gap-2 rounded-radius px-2 py-1.5 text-left text-sm text-fg outline-none transition-colors hover:bg-subtle focus:bg-subtle disabled:pointer-events-none disabled:opacity-50",
          className
        )}
      >
        {children}
      </button>
      {separator && <hr className="my-1 border-t border-border" />}
    </>
  );
}
