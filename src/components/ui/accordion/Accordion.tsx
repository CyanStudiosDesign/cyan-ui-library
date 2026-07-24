"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { cn } from "@/lib/cn";

type AccordionType = "single" | "multiple";

type AccordionContextValue = {
  type: AccordionType;
  openItems: string[];
  level: number;
  toggleItem: (value: string) => void;
};

export const AccordionContext = createContext<AccordionContextValue | null>(
  null
);

export type AccordionProps = {
  children: ReactNode;
  type?: AccordionType;
  defaultValue?: string | string[];
  className?: string;
};

export default function Accordion({
  children,
  type = "single",
  defaultValue,
  className,
}: AccordionProps) {
  const parentAccordion = useContext(AccordionContext);
  const level = parentAccordion ? parentAccordion.level + 1 : 0;

  const initialOpenItems = Array.isArray(defaultValue)
    ? defaultValue
    : defaultValue
    ? [defaultValue]
    : [];

  const [openItems, setOpenItems] = useState<string[]>(initialOpenItems);

  const toggleItem = useCallback((value: string) => {
    setOpenItems((currentItems) => {
      const isOpen = currentItems.includes(value);

      if (type === "multiple") {
        return isOpen
          ? currentItems.filter((item) => item !== value)
          : [...currentItems, value];
      }

      return isOpen ? [] : [value];
    });
  }, [type]);

  const contextValue = useMemo(
    () => ({ type, openItems, level, toggleItem }),
    [level, openItems, toggleItem, type]
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        className={cn(
          "w-full",
          level > 0 && "ml-4 border-l border-border pl-4",
          className
        )}
        data-accordion-level={level}
        data-accordion-root=""
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}
