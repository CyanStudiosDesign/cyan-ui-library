"use client";

import React, { useMemo, useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface SankeyNode {
  id: string;
  label: string;
  column: 0 | 1 | 2;
  color?: string;
}

export interface SankeyLink {
  source: string;
  target: string;
  value: number;
}

export interface SankeyChartProps {
  title?: string;
  nodes: SankeyNode[];
  links: SankeyLink[];
  height?: number;
  className?: string;
}

const NODE_COLORS = ["#38bdf8", "#a855f7", "#22c55e", "#f59e0b", "#ec4899"];

export function SankeyChart({
  title = "User Flow",
  nodes,
  links,
  height = 200,
  className,
}: SankeyChartProps) {
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const width = 460;
  const nodeWidth = 10;
  const padX = 16;
  const padY = 18;
  const innerH = height - padY * 2;

  const layout = useMemo(() => {
    const columns: [SankeyNode[], SankeyNode[], SankeyNode[]] = [[], [], []];
    for (const n of nodes) columns[n.column].push(n);

    const nodeTotals = new Map<string, number>();
    for (const n of nodes) nodeTotals.set(n.id, 0);
    for (const l of links) {
      nodeTotals.set(l.source, (nodeTotals.get(l.source) ?? 0) + l.value);
    }
    for (const l of links) {
      const targetIn = links
        .filter((x) => x.target === l.target)
        .reduce((s, x) => s + x.value, 0);
      nodeTotals.set(l.target, Math.max(nodeTotals.get(l.target) ?? 0, targetIn));
    }

    const colPositions = [padX, width / 2 - nodeWidth / 2, width - padX - nodeWidth];
    const nodeRects = new Map<
      string,
      { x: number; y: number; h: number; color: string; label: string; value: number; column: number }
    >();

    columns.forEach((colNodes, cIdx) => {
      const totalColVal = Math.max(
        1,
        colNodes.reduce((s, n) => s + Math.max(1, nodeTotals.get(n.id) ?? 1), 0),
      );
      const gap = 10;
      const availH = Math.max(40, innerH - Math.max(0, colNodes.length - 1) * gap);
      let cursorY = padY;

      colNodes.forEach((n, idx) => {
        const val = Math.max(1, nodeTotals.get(n.id) ?? 1);
        const h = Math.max(14, (val / totalColVal) * availH);
        nodeRects.set(n.id, {
          x: colPositions[cIdx],
          y: cursorY,
          h,
          color: n.color ?? NODE_COLORS[(cIdx * 2 + idx) % NODE_COLORS.length],
          label: n.label,
          value: nodeTotals.get(n.id) ?? 0,
          column: cIdx,
        });
        cursorY += h + gap;
      });
    });

    const outOffsets = new Map<string, number>();
    const inOffsets = new Map<string, number>();

    const ribbons = links.map((l) => {
      const src = nodeRects.get(l.source);
      const tgt = nodeRects.get(l.target);
      if (!src || !tgt) return null;

      const srcTotal = Math.max(1, src.value);
      const tgtTotal = Math.max(1, tgt.value);
      const srcThick = Math.max(4, (l.value / srcTotal) * src.h);
      const tgtThick = Math.max(4, (l.value / tgtTotal) * tgt.h);

      const sOff = outOffsets.get(l.source) ?? 0;
      const tOff = inOffsets.get(l.target) ?? 0;
      outOffsets.set(l.source, sOff + srcThick);
      inOffsets.set(l.target, tOff + tgtThick);

      const y0 = src.y + sOff + srcThick / 2;
      const y1 = tgt.y + tOff + tgtThick / 2;
      const x0 = src.x + nodeWidth;
      const x1 = tgt.x;
      const cx = (x0 + x1) / 2;

      return {
        ...l,
        d: `M ${x0} ${y0} C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`,
        strokeWidth: (srcThick + tgtThick) / 2,
        color: src.color,
        srcLabel: src.label,
        tgtLabel: tgt.label,
      };
    });

    return { nodeRects, ribbons };
  }, [nodes, links, innerH]);

  const activeLink = hoveredLink !== null ? layout.ribbons[hoveredLink] : null;
  const activeNodeRect = hoveredNode ? layout.nodeRects.get(hoveredNode) : null;
  const totalFlow = links
    .filter((l) => layout.nodeRects.get(l.source)?.column === 0)
    .reduce((s, l) => s + l.value, 0);

  const readoutValue = activeLink
    ? activeLink.value
    : activeNodeRect
      ? activeNodeRect.value
      : totalFlow;
  const readoutLabel = activeLink
    ? `${activeLink.srcLabel} → ${activeLink.tgtLabel}`
    : activeNodeRect
      ? activeNodeRect.label
      : "Total flow";

  return (
    <div
      className={cn(
        "w-full rounded-radius-lg border border-border bg-surface p-4 shadow-sm select-none",
        className,
      )}
    >
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <div>
          <div className="text-sm font-medium text-fg">{title}</div>
          <div className="text-xs text-fg-subtle">{readoutLabel}</div>
        </div>
        <div className="text-lg font-semibold tabular-nums text-fg">
          <Counter value={readoutValue} duration={0.35} />
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        onMouseLeave={() => {
          setHoveredLink(null);
          setHoveredNode(null);
        }}
      >
        {layout.ribbons.map((r, idx) => {
          if (!r) return null;
          const isActive =
            hoveredLink === idx ||
            (hoveredNode !== null &&
              (r.source === hoveredNode || r.target === hoveredNode));
          const isDimmed =
            (hoveredLink !== null && hoveredLink !== idx) ||
            (hoveredNode !== null &&
              r.source !== hoveredNode &&
              r.target !== hoveredNode);

          return (
            <path
              key={`${r.source}-${r.target}-${idx}`}
              d={r.d}
              fill="none"
              stroke={r.color}
              strokeWidth={r.strokeWidth}
              strokeOpacity={isActive ? 0.58 : isDimmed ? 0.1 : 0.28}
              onMouseEnter={() => setHoveredLink(idx)}
              className="cursor-pointer"
              style={{
                transition: reduced ? "none" : "stroke-opacity 180ms ease",
              }}
            />
          );
        })}

        {Array.from(layout.nodeRects.entries()).map(([id, rect]) => {
          const isDimmed = hoveredNode !== null && hoveredNode !== id;
          return (
            <g
              key={id}
              onMouseEnter={() => setHoveredNode(id)}
              onMouseLeave={() => setHoveredNode(null)}
              className="cursor-pointer"
              style={{
                opacity: isDimmed ? 0.45 : 1,
                transition: reduced ? "none" : "opacity 180ms ease",
              }}
            >
              <rect
                x={rect.x}
                y={rect.y}
                width={nodeWidth}
                height={rect.h}
                rx={3}
                fill={rect.color}
              />
              <text
                x={rect.column === 2 ? rect.x - 6 : rect.x + nodeWidth + 6}
                y={rect.y + rect.h / 2 + 3}
                textAnchor={rect.column === 2 ? "end" : "start"}
                fontSize="10"
                fill="var(--color-fg-muted)"
                className="font-mono pointer-events-none"
              >
                {rect.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default SankeyChart;
