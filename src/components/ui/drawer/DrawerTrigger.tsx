"use client";

import { cloneElement, isValidElement } from "react";
import type { MouseEvent, ReactElement } from "react";
import { useDrawer } from "./DrawerContext";

export interface DrawerTriggerProps {
  children: React.ReactNode;
}

export function DrawerTrigger({ children }: DrawerTriggerProps) {
  const { setOpen } = useDrawer();

  if (isValidElement(children)) {
    const child = children as ReactElement<{
      onClick?: (event: MouseEvent<HTMLElement>) => void;
    }>;

    return cloneElement(child, {
      onClick: (event: MouseEvent<HTMLElement>) => {
        child.props.onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(true);
        }
      },
    });
  }

  return (
    <button type="button" onClick={() => setOpen(true)} className="inline-flex">
      {children}
    </button>
  );
}
