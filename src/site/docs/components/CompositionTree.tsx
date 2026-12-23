import React from "react";
import type { CompositionNode } from "@/registry/types";

interface TreeProps {
  node: CompositionNode;
  depth?: number;
}

export function CompositionTree({ node, depth = 0 }: TreeProps) {
  const children = node.children ?? [];
  const hasChildren = children.length > 0;
  const indentStyle = { paddingLeft: `${depth * 20}px` };

  if (!hasChildren) {
    return (
      <div className="font-mono text-sm leading-7 text-fg">
        <div
          style={indentStyle}
          className="rounded px-2 transition-colors hover:bg-subtle"
        >
          <span className="text-fg-muted">&lt;</span>
          <span className={depth === 0 ? "font-semibold text-fg" : "text-fg"}>
            {node.name}
          </span>
          <span className="text-fg-muted"> /&gt;</span>
        </div>
      </div>
    );
  }

  return (
    <div className="font-mono text-sm leading-7 text-fg">
      <div
        style={indentStyle}
        className="rounded px-2 transition-colors hover:bg-subtle"
      >
        <span className="text-fg-muted">&lt;</span>
        <span className={depth === 0 ? "font-semibold text-fg" : "text-fg"}>
          {node.name}
        </span>
        <span className="text-fg-muted">&gt;</span>
      </div>

      {children.map((child, index) => (
        <CompositionTree
          key={`${child.name}-${index}`}
          node={child}
          depth={depth + 1}
        />
      ))}

      <div
        style={indentStyle}
        className="rounded px-2 transition-colors hover:bg-subtle"
      >
        <span className="text-fg-muted">&lt;/</span>
        <span className={depth === 0 ? "font-semibold text-fg" : "text-fg"}>
          {node.name}
        </span>
        <span className="text-fg-muted">&gt;</span>
      </div>
    </div>
  );
}
