"use client";

import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import styles from "./BranchedMenu.module.css";

export type BranchedMenuChild = {
  value: string;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
  href?: string;
};

export type BranchedMenuItem = {
  label: string;
  value?: string;
  children?: readonly BranchedMenuChild[];
};

export type BranchedMenuProps = {
  items?: readonly BranchedMenuItem[];
  defaultOpen?: number | readonly number[];
  defaultActive?: string;
  activeValue?: string;
  onSelect?: (value: string, item: BranchedMenuChild | BranchedMenuItem) => void;
  onLinkClick?: (event: MouseEvent<HTMLAnchorElement>, item: BranchedMenuChild) => void;
  onToggle?: (index: number, open: boolean) => void;
  color?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
  drawDuration?: number;
  foldDuration?: number;
  className?: string;
};

const defaultItems: BranchedMenuItem[] = [
  {
    label: "Getting started",
    children: [
      { value: "installation", label: "Installation" },
      { value: "quick-start", label: "Quick start" },
      { value: "configuration", label: "Configuration" },
      { value: "theming", label: "Theming" },
    ],
  },
  {
    label: "Components",
    children: [
      { value: "buttons", label: "Buttons" },
      { value: "typography", label: "Typography" },
      { value: "overlays", label: "Overlays" },
      { value: "toasts", label: "Toasts" },
    ],
  },
];

export function BranchedMenu({
  items = defaultItems,
  defaultOpen = 1,
  defaultActive = "buttons",
  activeValue,
  onSelect,
  onLinkClick,
  onToggle,
  color = "var(--color-fg)",
  accentColor = "var(--color-fg)",
  lineColor = "color-mix(in srgb, var(--color-fg-muted) 48%, transparent)",
  width = 300,
  rowHeight = 40,
  indent = 34,
  trunk = 16,
  radius,
  lineWidth = 2,
  fontSize = 15,
  drawDuration = 180,
  foldDuration = 220,
  className,
}: BranchedMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(() => new Set(typeof defaultOpen === "number" ? [defaultOpen] : defaultOpen));
  const [internalActive, setActive] = useState(defaultActive);
  const [lastActiveValue, setLastActiveValue] = useState(activeValue);
  const active = activeValue ?? internalActive;
  const rootRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const activeGroup = items.findIndex((item) => item.children?.length
    ? item.children.some((child) => child.value === active)
    : (item.value ?? item.label) === active);

  if (activeValue !== lastActiveValue) {
    setLastActiveValue(activeValue);
    if (activeGroup >= 0 && !open.has(activeGroup)) setOpen(new Set([...open, activeGroup]));
  }

  useLayoutEffect(() => {
    const root = rootRef.current;
    const marker = markerRef.current;
    if (!root || !marker || activeGroup < 0) return;
    const headers = root.querySelectorAll<HTMLElement>("[data-branch-heading]");
    const header = headers[activeGroup];
    if (!header) return;

    function align() {
      if (!root || !marker) return;
      const { top, height } = header.getBoundingClientRect();
      marker.style.setProperty("--marker-y", `${top - root.getBoundingClientRect().top + height / 2}px`);
    }

    align();
    const observer = new ResizeObserver(align);
    observer.observe(root);
    for (const header of headers) {
      if (header.parentElement) observer.observe(header.parentElement);
    }
    return () => observer.disconnect();
  }, [activeGroup, items, rowHeight]);

  function select(value: string, item: BranchedMenuChild | BranchedMenuItem) {
    if (value === active) return;
    if (activeValue === undefined) setActive(value);
    onSelect?.(value, item);
  }

  function toggle(index: number) {
    const next = new Set(open);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setOpen(next);
    onToggle?.(index, next.has(index));
  }

  const style = {
    width,
    "--branch-color": color,
    "--branch-accent": accentColor,
    "--branch-line": lineColor,
    "--branch-row": `${rowHeight}px`,
    "--branch-indent": `${indent}px`,
    "--branch-trunk": `${trunk}px`,
    "--branch-radius": radius === undefined ? "var(--radius)" : `${radius}px`,
    "--branch-stroke": `${lineWidth}px`,
    "--branch-font": `${fontSize}px`,
    "--branch-draw": `${drawDuration}ms`,
    "--branch-fold": `${foldDuration}ms`,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="Branched menu"
      className={className ? `${styles.root} ${className}` : styles.root}
      style={style}
    >
      <span ref={markerRef} className={styles.marker} aria-hidden="true" data-active={activeGroup >= 0} />
      {items.map((item, index) => {
        const branch = item.children;
        const isOpen = open.has(index);
        const panelId = `${id}-branch-${index}`;
        const selectedRow = branch?.findIndex((child) => child.value === active) ?? -1;
        const leafValue = item.value ?? item.label;

        return (
          <div key={item.value ?? item.label}>
            <button
              type="button"
              data-branch-heading
              className={styles.heading}
              aria-expanded={branch?.length ? isOpen : undefined}
              aria-controls={branch?.length ? panelId : undefined}
              aria-current={!branch?.length && active === leafValue ? "true" : undefined}
              onClick={() => branch?.length ? toggle(index) : select(leafValue, item)}
            >
              <span className={styles.label}>{item.label}</span>
              {!!branch?.length && <span className={styles.chevron} aria-hidden="true" />}
            </button>
            {!!branch?.length && (
              <div id={panelId} className={styles.fold} data-open={isOpen} inert={!isOpen}>
                <div className={styles.clipped}>
                  <ul className={styles.branch}>
                    <li className={styles.lines} aria-hidden="true">
                      <BranchLines
                        count={branch.length}
                        selected={selectedRow}
                        rowHeight={rowHeight}
                        indent={indent}
                        lineWidth={lineWidth}
                        duration={drawDuration}
                      />
                    </li>
                    {branch.map((child) => {
                      const content = (
                        <>
                          {child.icon != null && <span aria-hidden="true" className={styles.icon}>{child.icon}</span>}
                          <span className={styles.label}>{child.label}</span>
                          {child.badge != null && <span className="ml-auto shrink-0">{child.badge}</span>}
                        </>
                      );
                      return (
                        <li className={styles.leaf} key={child.value}>
                          {child.href ? (
                            <a
                              href={child.href}
                              className={styles.choice}
                              aria-current={active === child.value ? "page" : undefined}
                              onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                                onLinkClick?.(event, child);
                                select(child.value, child);
                              }}
                            >
                              {content}
                            </a>
                          ) : (
                            <button
                              type="button"
                              className={styles.choice}
                              aria-current={active === child.value ? "true" : undefined}
                              onClick={() => select(child.value, child)}
                            >
                              {content}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function BranchLines({ count, selected, rowHeight, indent, lineWidth, duration }: {
  count: number;
  selected: number;
  rowHeight: number;
  indent: number;
  lineWidth: number;
  duration: number;
}) {
  const activeRef = useRef<SVGPathElement>(null);
  const animation = useRef<Animation>(null);
  const previous = useRef<{ shape: string; length: number; bend: number }>(null);
  const x = lineWidth / 2;
  const end = Math.max(x, indent - 6);
  const radius = Math.max(0, Math.min(9, rowHeight / 2 - 1, end - x));
  const center = (index: number) => (index + 0.5) * rowHeight;
  const bendStart = (index: number) => center(index) - radius;
  const elbow = (index: number) => `Q ${x} ${center(index)} ${x + radius} ${center(index)} H ${end}`;
  const base = `M ${x} 0 V ${bendStart(count - 1)} ${Array.from({ length: count }, (_, index) =>
    `M ${x} ${bendStart(index)} ${elbow(index)}`).join(" ")}`;
  const bend = selected >= 0 ? bendStart(selected) : 0;
  const shape = selected >= 0 ? `M ${x} 0 V ${bend} ${elbow(selected)}` : "";

  useLayoutEffect(() => {
    const path = activeRef.current;
    if (!path) return;
    const from = previous.current;
    const remaining = from ? Number.parseFloat(getComputedStyle(path).strokeDashoffset) || 0 : 0;
    animation.current?.cancel();

    if (!shape) {
      path.removeAttribute("d");
      previous.current = null;
      return;
    }

    const shared = from ? Math.min(Math.max(0, from.length - remaining), from.bend, bend) : 0;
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
        [{ strokeDashoffset: Math.max(0, length - start) }, { strokeDashoffset: 0 }],
        { duration, easing: "cubic-bezier(.2,.8,.25,1)" },
      );
    }

    if (!reduced && duration > 0 && from && from.bend > bend && from.length - remaining > shared) {
      animation.current = path.animate(
        [{ strokeDashoffset: remaining }, { strokeDashoffset: from.length - shared }],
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

  return (
    <svg width={indent} height={rowHeight * count} aria-hidden="true" focusable="false">
      <path className={styles.restingLine} d={base} fill="none" strokeWidth={lineWidth} strokeLinecap="round" />
      <path ref={activeRef} className={styles.activeLine} fill="none" strokeWidth={lineWidth} strokeLinecap="round" />
    </svg>
  );
}
