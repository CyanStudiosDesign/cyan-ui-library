import React from "react";
import { cn } from "@/lib/cn";

export interface TimelineProps {
  children: React.ReactNode;
  className?: string;
}

export default function Timeline({ children, className }: TimelineProps) {
  const items = React.Children.toArray(children);

  return (
    <ol className={cn("flex flex-col w-full", className)}>
      {items.map((child, index) => {
        if (!React.isValidElement<{ index?: number; isLast?: boolean }>(child)) {
          return child;
        }
        return React.cloneElement(child, {
          index: child.props.index ?? index,
          isLast: child.props.isLast ?? index === items.length - 1,
        });
      })}
    </ol>
  );
}
