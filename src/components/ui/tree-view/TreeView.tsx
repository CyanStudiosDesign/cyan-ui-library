"use client";

import {
  ButtonHTMLAttributes,
  createContext,
  KeyboardEvent,
  ReactNode,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { FileText, Folder, type LucideIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/cn";
import styles from "./TreeView.module.css";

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

function TreeBranchLines({
  centers,
  height,
  selected,
  indent = 16,
  lineWidth = 1.5,
  duration = 280,
}: {
  centers: number[];
  height: number;
  selected: number;
  indent?: number;
  lineWidth?: number;
  duration?: number;
}) {
  const activeRef = useRef<SVGPathElement>(null);
  const animation = useRef<Animation>(null);
  const previous = useRef<{ shape: string; length: number; bend: number }>(null);

  const count = centers.length;
  const x = lineWidth / 2;
  const end = Math.max(x, indent - 4);
  const radius = Math.max(0, Math.min(8, end - x));

  const bendStart = (index: number) => Math.max(0, centers[index] - radius);
  const elbow = (index: number) =>
    `Q ${x} ${centers[index]} ${x + radius} ${centers[index]} H ${end}`;

  const base =
    count > 0
      ? `M ${x} 0 V ${bendStart(count - 1)} ${centers
          .map((_, index) => `M ${x} ${bendStart(index)} ${elbow(index)}`)
          .join(" ")}`
      : "";

  const bend = selected >= 0 && selected < count ? bendStart(selected) : 0;
  const shape =
    selected >= 0 && selected < count
      ? `M ${x} 0 V ${bend} ${elbow(selected)}`
      : "";

  useLayoutEffect(() => {
    const path = activeRef.current;
    if (!path) return;
    const from = previous.current;
    const remaining = from
      ? Number.parseFloat(getComputedStyle(path).strokeDashoffset) || 0
      : 0;
    animation.current?.cancel();

    if (!shape) {
      path.removeAttribute("d");
      previous.current = null;
      return;
    }

    const shared = from
      ? Math.min(Math.max(0, from.length - remaining), from.bend, bend)
      : 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function draw(start: number) {
      if (!path) return;
      path.setAttribute("d", shape);
      const length = path.getTotalLength();
      previous.current = { shape, length, bend };
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = "0";
      if (reduced || duration <= 0) return;
      animation.current = path.animate(
        [
          { strokeDashoffset: Math.max(0, length - start) },
          { strokeDashoffset: 0 },
        ],
        { duration, easing: "cubic-bezier(.2,.8,.25,1)" },
      );
    }

    if (
      !reduced &&
      duration > 0 &&
      from &&
      from.bend > bend &&
      from.length - remaining > shared
    ) {
      animation.current = path.animate(
        [
          { strokeDashoffset: remaining },
          { strokeDashoffset: from.length - shared },
        ],
        { duration: duration * 0.55, easing: "ease-in-out" },
      );
      animation.current.onfinish = () => draw(shared);
    } else {
      draw(shared);
    }

    return () => {
      if (animation.current) animation.current.onfinish = null;
    };
  }, [shape, bend, duration]);

  useLayoutEffect(() => () => animation.current?.cancel(), []);

  if (count === 0 || height <= 0) return null;

  return (
    <span className={styles.lines} aria-hidden="true">
      <svg width={indent} height={height} aria-hidden="true" focusable="false">
        <path
          className={styles.restingLine}
          d={base}
          fill="none"
          strokeWidth={lineWidth}
          strokeLinecap="round"
        />
        <path
          ref={activeRef}
          className={styles.activeLine}
          fill="none"
          strokeWidth={lineWidth}
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function TreeFolder({
  label,
  id,
  icon: Icon = Folder,
  children,
}: TreeFolderProps) {
  const { level } = useContext(TreeLevelContext);
  const value = id ?? slug(label);
  const branchRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<{
    centers: number[];
    height: number;
    selected: number;
  }>({ centers: [], height: 0, selected: -1 });

  useLayoutEffect(() => {
    const branch = branchRef.current;
    if (!branch) return;

    function measure() {
      if (!branch) return;
      const branchRect = branch.getBoundingClientRect();
      if (branchRect.height === 0) return;

      const nodes = Array.from(branch.children).filter((el): el is HTMLElement =>
        el.hasAttribute("data-tree-node"),
      );

      const centers: number[] = [];
      let selected = -1;

      nodes.forEach((node, index) => {
        const row = node.matches("[data-tree-row]")
          ? node
          : node.querySelector<HTMLElement>("[data-tree-row]");
        if (row) {
          const rowRect = row.getBoundingClientRect();
          centers.push(rowRect.top - branchRect.top + rowRect.height / 2);
        } else {
          const nodeRect = node.getBoundingClientRect();
          centers.push(nodeRect.top - branchRect.top + 16);
        }

        if (
          node.getAttribute("aria-selected") === "true" ||
          node.querySelector('[aria-selected="true"]')
        ) {
          selected = index;
        }
      });

      setMetrics((prev) => {
        if (
          prev.height === branchRect.height &&
          prev.selected === selected &&
          prev.centers.length === centers.length &&
          prev.centers.every((c, i) => Math.abs(c - centers[i]) < 0.5)
        ) {
          return prev;
        }
        return { centers, height: branchRect.height, selected };
      });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(branch);
    const mutationObserver = new MutationObserver(measure);
    mutationObserver.observe(branch, {
      attributes: true,
      subtree: true,
      attributeFilter: ["aria-selected", "data-state"],
      childList: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [children]);

  return (
    <AccordionItem value={value} data-tree-node="" className="border-b-0">
      <AccordionTrigger
        data-level={level}
        data-tree-row=""
        role="treeitem"
        className={cn(styles.row, "border-0 font-medium text-fg")}
      >
        <span className="flex min-w-0 items-center gap-2">
          <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate">{label}</span>
        </span>
      </AccordionTrigger>

      <AccordionContent className="px-0 pb-0.5 pt-0">
        <TreeLevelContext.Provider value={{ level: level + 1 }}>
          <div ref={branchRef} className={styles.branch} role="group">
            <TreeBranchLines
              centers={metrics.centers}
              height={metrics.height}
              selected={metrics.selected}
            />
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

  return (
    <button
      {...props}
      data-level={level}
      data-tree-node=""
      data-tree-row=""
      data-selected={selected ? "true" : undefined}
      aria-selected={selected}
      className={cn(
        styles.row,
        "focus-ring-visible disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      disabled={disabled}
      role="treeitem"
      type="button"
    >
      <Icon className="size-4 shrink-0 text-fg-subtle" aria-hidden="true" />
      <span className="truncate">{label}</span>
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
        `[role="treeitem"]:not(:disabled)`,
      ),
    );

    if (treeItems.length === 0) return;

    event.preventDefault();

    const currentIndex = treeItems.indexOf(
      document.activeElement as HTMLElement,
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
        className={styles.tree}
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
