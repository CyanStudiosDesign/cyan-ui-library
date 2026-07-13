"use client";

import {
  createContext,
  useContext,
  useId,
  useMemo,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type TabsOrientation = "horizontal" | "vertical";
type TabsActivationMode = "automatic" | "manual";

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
  orientation: TabsOrientation;
  activationMode: TabsActivationMode;
};

const TabsContext = createContext<TabsContextValue | null>(null);

export type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  activationMode?: TabsActivationMode;
  children: ReactNode;
};

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  activationMode = "automatic",
  className,
  children,
  ...props
}: TabsProps) {
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const selectedValue = value ?? internalValue;

  const context = useMemo<TabsContextValue>(
    () => ({
      value: selectedValue,
      setValue: (nextValue) => {
        if (value === undefined) {
          setInternalValue(nextValue);
        }

        onValueChange?.(nextValue);
      },
      baseId,
      orientation,
      activationMode,
    }),
    [activationMode, baseId, onValueChange, orientation, selectedValue, value]
  );

  return (
    <TabsContext.Provider value={context}>
      <div
        className={cn(
          "flex w-full flex-col gap-3 text-fg",
          orientation === "vertical" && "sm:flex-row",
          className
        )}
        data-orientation={orientation}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabsListProps = HTMLAttributes<HTMLDivElement>;

export function TabsList({ className, onKeyDown, ...props }: TabsListProps) {
  const context = useTabsContext("TabsList");

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]:not(:disabled)'
      )
    );
    const currentIndex = tabs.findIndex((tab) => tab === document.activeElement);
    if (currentIndex === -1) return;

    const isHorizontal = context.orientation === "horizontal";
    const previousKey = isHorizontal ? "ArrowLeft" : "ArrowUp";
    const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
    let nextIndex = currentIndex;

    if (event.key === previousKey) {
      nextIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
    } else if (event.key === nextKey) {
      nextIndex = currentIndex === tabs.length - 1 ? 0 : currentIndex + 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    tabs[nextIndex]?.focus();

    if (context.activationMode === "automatic") {
      tabs[nextIndex]?.click();
    }
  }

  return (
    <div
      role="tablist"
      aria-orientation={context.orientation}
      className={cn(
        "inline-flex w-fit max-w-full gap-1 overflow-x-auto rounded-radius border border-border bg-subtle p-1",
        context.orientation === "vertical" &&
          "w-full flex-row sm:w-48 sm:flex-col sm:overflow-x-visible",
        className
      )}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export type TabsTriggerProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> & {
  value: string;
};

export function TabsTrigger({
  value,
  className,
  onClick,
  onKeyDown,
  disabled,
  ...props
}: TabsTriggerProps) {
  const context = useTabsContext("TabsTrigger");
  const selected = context.value === value;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || context.activationMode === "automatic") {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      context.setValue(value);
    }
  }

  return (
    <button
      type="button"
      role="tab"
      id={getTriggerId(context.baseId, value)}
      aria-controls={getContentId(context.baseId, value)}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      className={cn(
        "focus-ring-visible inline-flex h-9 items-center justify-center whitespace-nowrap rounded-radius px-3 text-sm font-medium leading-none text-fg-muted transition-colors hover:bg-surface hover:text-fg disabled:pointer-events-none disabled:text-fg-subtle",
        selected && "bg-canvas text-fg shadow-sm",
        context.orientation === "vertical" && "sm:w-full sm:justify-start",
        className
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          context.setValue(value);
        }
      }}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export type TabsContentProps = HTMLAttributes<HTMLDivElement> & {
  value: string;
  forceMount?: boolean;
};

export function TabsContent({
  value,
  forceMount = false,
  className,
  ...props
}: TabsContentProps) {
  const context = useTabsContext("TabsContent");
  const selected = context.value === value;

  if (!forceMount && !selected) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={getContentId(context.baseId, value)}
      aria-labelledby={getTriggerId(context.baseId, value)}
      hidden={!selected}
      tabIndex={0}
      className={cn(
        "focus-ring-visible min-w-0 flex-1 rounded-radius border border-border bg-surface p-4 text-sm leading-normal text-fg-muted shadow-sm",
        className
      )}
      {...props}
    />
  );
}

function useTabsContext(component: string) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(`${component} must be used inside Tabs`);
  }

  return context;
}

function getTriggerId(baseId: string, value: string) {
  return `${baseId}-${sanitizeValue(value)}-trigger`;
}

function getContentId(baseId: string, value: string) {
  return `${baseId}-${sanitizeValue(value)}-content`;
}

function sanitizeValue(value: string) {
  return value.replace(/[^a-zA-Z0-9_-]/g, "-");
}
