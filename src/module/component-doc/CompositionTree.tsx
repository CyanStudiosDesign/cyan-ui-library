import React from 'react';
import type { CompositionNode } from "@/module/types/component-doc";

interface TreeProps {
  node: CompositionNode;
  isLast?: boolean;
  depth?: number;
}

export function CompositionTree({ node, isLast = true, depth = 0 }: TreeProps) {
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="font-mono text-sm leading-none select-none flex flex-col">
      {/* Node Row */}
      <div className="flex items-center h-6">
        {/* Render indentation guide lines */}
        {depth > 0 && (
          <span className="text-muted-foreground/40 font-light mr-1">
            {isLast ? "└── " : "├── "}
          </span>
        )}
        
        {/* Component Name */}
        <span className={`px-1.5 py-0.5 rounded text-sm ${depth === 0 ? "font-bold text-foreground" : "text-muted-foreground"}`}>
          {node.name}
        </span>
      </div>

      {/* Children Container */}
      {hasChildren && (
        <div className="flex flex-col relative pl-4 border-l border-muted-foreground/20 ml-[7px] my-0.5">
          {node.children!.map((child, index) => (
            <CompositionTree
              key={child.name + index}
              node={child}
              depth={depth + 1}
              isLast={index === node.children!.length - 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}