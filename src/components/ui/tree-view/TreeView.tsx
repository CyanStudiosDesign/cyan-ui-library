"use client";

import {
  ButtonHTMLAttributes,
  createContext,
  KeyboardEvent,
  ReactNode,
  useContext,
} from "react";
import { FileText, Folder, type LucideIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/cn";

type TreeLevelContextValue = {
  level: number;
};

const TreeLevelContext = createContext<TreeLevelContextValue>({ level: 0 });

export type TreeViewProps = {
  label?: string;
  id?: string;
  defaultOpenIds?: string[];
  className?: string;
  children: ReactNode;
};

export type TreeFolderProps = {
  label: string;
  id?: string;
  icon?: LucideIcon;
  children: ReactNode;
};

export type TreeItemProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  label: string;
  icon?: LucideIcon;
  selected?: boolean;
};

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function TreeFolder({
  label,
  id,
  icon: Icon = Folder,
  children,
}: TreeFolderProps) {
  const { level } = useContext(TreeLevelContext);
  const value = id ?? slug(label);
  const paddingLeft = `${level * 24 + 12}px`;

  return (
    <AccordionItem value={value} className="border-b-0">
      <AccordionTrigger
        data-level={level}
        role="treeitem"
        className="tree-view-row rounded-radius border-0 py-2 text-sm"
        style={{ paddingLeft }}
      >
        <span className="flex items-center gap-2">
          <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {label}
        </span>
      </AccordionTrigger>

      <AccordionContent className="px-0 pb-1 pt-0">
        <TreeLevelContext.Provider value={{ level: level + 1 }}>
          <div className="tree-view-branch space-y-1" role="group">
            {children}
          </div>
        </TreeLevelContext.Provider>
      </AccordionContent>
    </AccordionItem>
  );
}

export function TreeItem({
  label,
  icon: Icon = FileText,
  selected = false,
  className,
  disabled,
  ...props
}: TreeItemProps) {
  const { level } = useContext(TreeLevelContext);
  const paddingLeft = `${level * 24 + 12}px`;

  return (
    <button
      {...props}
      data-level={level}
      aria-selected={selected}
      className={cn(
        "tree-view-row flex w-full items-center gap-2 rounded-radius px-3 py-2 text-left text-sm text-fg-muted transition-colors  focus-ring-visible disabled:cursor-not-allowed disabled:opacity-50",
        selected && "bg-subtle text-fg",
        className
      )}
      disabled={disabled}
      role="treeitem"
      style={{ paddingLeft }}
      type="button"
    >
      <Icon className="size-4 shrink-0 text-fg-subtle" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export default function TreeView({
  label,
  id,
  defaultOpenIds = [],
  className,
  children,
}: TreeViewProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented) return;

    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    const treeItems = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        `[role="treeitem"]:not(:disabled)`
      )
    );

    if (treeItems.length === 0) return;

    event.preventDefault();

    const currentIndex = treeItems.indexOf(
      document.activeElement as HTMLElement
    );
    const nextIndex = (() => {
      if (event.key === "Home") return 0;
      if (event.key === "End") return treeItems.length - 1;
      if (currentIndex === -1) return 0;
      if (event.key === "ArrowDown")
        return (currentIndex + 1) % treeItems.length;
      return (currentIndex - 1 + treeItems.length) % treeItems.length;
    })();

    treeItems[nextIndex]?.focus();
  }

  return (
    <Accordion
      className={cn("max-w-md border-0 bg-transparent", className)}
      defaultValue={defaultOpenIds}
      type="multiple"
    >
      <div
        aria-label={label ?? "Tree view"}
        className="tree-view space-y-1"
        onKeyDown={handleKeyDown}
        role="tree"
      >
        <TreeLevelContext.Provider value={{ level: 0 }}>
          {label ? (
            <TreeFolder label={label} id={id ?? slug(label)}>
              {children}
            </TreeFolder>
          ) : (
            children
          )}
        </TreeLevelContext.Provider>
      </div>
    </Accordion>
  );
}
