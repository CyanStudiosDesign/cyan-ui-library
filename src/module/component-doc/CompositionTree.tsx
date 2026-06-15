import React from "react";
import type { CompositionNode } from "@/module/types/component-doc";

interface TreeProps {
  node: CompositionNode;
  depth?: number;
  isLast?: boolean;
  parentLines?: boolean[];
}

export function CompositionTree({
  node,
  depth = 0,
  isLast = true,
  parentLines = [],
}: TreeProps) {
  const children = node.children ?? [];
  const hasChildren = children.length > 0;

  return (
    <div className="font-mono text-sm select-none text-fg">
      {/* Node Row */}
      <div 
        className="flex group h-8 focus-ring-visible rounded-md"
        tabIndex={0}
      >
        
        {/* Step 1: Render vertical lines for parents */}
        {parentLines.map((hasLine, idx) => (
          <div
            key={idx}
            className="w-6 flex justify-center relative shrink-0"
          >
            {hasLine && (
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-fg" />
            )}
            
          </div>
        ))}

        {/* Step 2: Render current node's branch connector */}
        {depth > 0 && (
          <div className="w-6 flex justify-center relative shrink-0">
            {/* Top half vertical line */}
            <div 
              className={`absolute top-0 left-1/2 w-px bg-fg ${
                isLast ? "h-4" : "h-full"
              }`} 
            />
            {/* Horizontal branch line */}
            <div className="absolute top-4 left-1/2 right-0 h-px bg-fg" />
          </div>
        )}

        {/* Step 3: Node Content Capsule */}
        <div className="flex items-center pl-2 pr-3 py-0.5 my-auto rounded-md transition-colors duration-150 group-hover:bg-subtle max-w-full overflow-hidden">
          <span
            className={`truncate ${
              depth === 0
                ? "font-bold text-fg"
                : "text-fg-muted group-hover:text-fg"
            }`}
          >
            {node.name}
          </span>
         
        </div>
        
      </div>
      

      {/* Children Recursion */}
      {hasChildren && (
        <div className="flex flex-col">
          {children.map((child, index) => {
            const isChildLast = index === children.length - 1;
            
            const nextParentLines = 
              depth === 0 
                ? [] 
                : [...parentLines, !isLast];

            return (
              <CompositionTree
                key={`${child.name}-${index}`}
                node={child}
                depth={depth + 1}
                isLast={isChildLast}
                parentLines={nextParentLines}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}