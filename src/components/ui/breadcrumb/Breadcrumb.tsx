"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@/components/ui/dropdown-menu";

export type BreadcrumbItemEntry = {
  label: React.ReactNode;
  href?: string;
};

export type BreadcrumbSeparatorType = "chevron" | "slash" | "dot" | "arrow";

export interface BreadcrumbProps extends React.ComponentPropsWithoutRef<"nav"> {
  items?: BreadcrumbItemEntry[];
  maxItems?: number;
  separator?: BreadcrumbSeparatorType | React.ReactNode;
}

function renderSeparatorNode(separator?: BreadcrumbSeparatorType | React.ReactNode) {
  if (separator === "slash") return "/";
  if (separator === "dot") return "•";
  if (separator === "arrow") return "→";
  if (separator === "chevron" || separator === undefined) return <ChevronRight />;
  return separator;
}

// --- Main Breadcrumb Wrapper ---
const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, maxItems = 3, separator = "chevron", children, ...props }, ref) => {
    if (items && items.length > 0) {
      const shouldCollapse = items.length > maxItems && maxItems >= 2;
      const firstItem = items[0];
      const collapsedItems = shouldCollapse
        ? items.slice(1, items.length - (maxItems - 1))
        : [];
      const trailingItems = shouldCollapse
        ? items.slice(items.length - (maxItems - 1))
        : items.slice(1);
      const sepNode = renderSeparatorNode(separator);

      return (
        <nav ref={ref} aria-label="breadcrumb" {...props}>
          <BreadcrumbList>
            <BreadcrumbItem>
              {items.length === 1 ? (
                <BreadcrumbPage>{firstItem.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={firstItem.href ?? "#"}>
                  {firstItem.label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>

            {collapsedItems.length > 0 && (
              <>
                <BreadcrumbSeparator>{sepNode}</BreadcrumbSeparator>
                <BreadcrumbItem>
                  <Dropdown glass={false}>
                    <DropdownTrigger
                      aria-label="Toggle collapsed breadcrumb items"
                      className="flex h-6 w-6 items-center justify-center rounded-radius border-none bg-transparent p-0 text-fg-muted shadow-none hover:bg-subtle hover:text-fg focus-ring-visible"
                    >
                      <BreadcrumbEllipsis className="h-6 w-6" />
                    </DropdownTrigger>
                    <DropdownContent className="min-w-36">
                      {collapsedItems.map((collapsed, idx) => (
                        <DropdownItem key={idx} href={collapsed.href ?? "#"}>
                          {collapsed.label}
                        </DropdownItem>
                      ))}
                    </DropdownContent>
                  </Dropdown>
                </BreadcrumbItem>
              </>
            )}

            {trailingItems.map((item, index) => {
              const isLast = index === trailingItems.length - 1;
              return (
                <React.Fragment key={index}>
                  <BreadcrumbSeparator>{sepNode}</BreadcrumbSeparator>
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage>{item.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink href={item.href ?? "#"}>
                        {item.label}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </nav>
      );
    }

    return (
      <nav ref={ref} aria-label="breadcrumb" {...props}>
        {children}
      </nav>
    );
  },
);
Breadcrumb.displayName = "Breadcrumb";

// --- Breadcrumb List (Ordered List) ---
const BreadcrumbList = React.forwardRef<
  HTMLOListElement,
  React.ComponentPropsWithoutRef<"ol">
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    className={cn(
      "flex flex-wrap items-center gap-1.5 wrap-break-words font-sans text-sm text-fg-muted",
      className,
    )}
    {...props}
  />
));
BreadcrumbList.displayName = "BreadcrumbList";

// --- Breadcrumb Item (List Item) ---
const BreadcrumbItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentPropsWithoutRef<"li">
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    className={cn("inline-flex items-center gap-1.5", className)}
    {...props}
  />
));
BreadcrumbItem.displayName = "BreadcrumbItem";

// --- Breadcrumb Link (Interactive Anchor/Button) ---
export interface BreadcrumbLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  asChild?: boolean;
}
const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot : "a";
    return (
      <Comp
        ref={ref}
        className={cn(
          "rounded-radius text-fg-muted transition-colors hover:text-fg focus-ring-visible",
          className,
        )}
        {...props}
      />
    );
  },
);
BreadcrumbLink.displayName = "BreadcrumbLink";

// --- Breadcrumb Page (Current Page / Active State) ---
const BreadcrumbPage = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    role="link"
    aria-disabled="true"
    aria-current="page"
    className={cn("font-normal text-fg", className)}
    {...props}
  />
));
BreadcrumbPage.displayName = "BreadcrumbPage";

// --- Breadcrumb Separator ---
const BreadcrumbSeparator = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"li">) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn("[&>svg]:w-3.5 [&>svg]:h-3.5 text-fg-subtle", className)}
    {...props}
  >
    {children ?? <ChevronRight />}
  </li>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

// --- Breadcrumb Ellipsis (For collapsed states) ---
const BreadcrumbEllipsis = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"span">) => (
  <span
    role="presentation"
    aria-hidden="true"
    className={cn(
      "flex h-9 w-9 items-center justify-center text-fg-subtle",
      className,
    )}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More</span>
  </span>
);
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
