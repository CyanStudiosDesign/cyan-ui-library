import type { ComponentProp } from "@/registry/types";

function formatBreakableType(type: string): string {
  return type
    .replace(/\s*\|\s*/g, " |\u200B ")
    .replace(/\s*=>\s*/g, " =>\u200B ")
    .replace(/,/g, ",\u200B");
}

export function PropsTable({ props }: { props: readonly ComponentProp[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface/60">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border/80">
            <th className="px-5 py-3.5 text-xs font-medium text-fg-muted">
              Name
            </th>
            <th className="px-5 py-3.5 text-xs font-medium text-fg-muted">
              Type
            </th>
            <th className="px-5 py-3.5 text-xs font-medium text-fg-muted">
              Default
            </th>
            <th className="px-5 py-3.5 text-xs font-medium text-fg-muted">
              Description
            </th>
          </tr>
        </thead>

        <tbody>
          {props.map((prop) => (
            <tr
              key={prop.name}
              className="border-b border-border/60 transition-colors hover:bg-subtle/35 last:border-b-0"
            >
              <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                <code className="inline-flex items-center rounded-md bg-subtle px-2.5 py-1 font-mono text-xs text-fg">
                  {prop.name}
                </code>
              </td>

              <td className="max-w-xs px-5 py-3.5 align-middle break-words">
                <code className="font-mono text-xs text-fg-muted">
                  {formatBreakableType(prop.type)}
                </code>
              </td>

              <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                {prop.defaultValue ? (
                  <code className="inline-flex items-center rounded-md border border-border bg-canvas/50 px-2.5 py-0.5 font-mono text-xs text-fg-muted">
                    {prop.defaultValue}
                  </code>
                ) : (
                  <span className="font-mono text-xs text-fg-subtle">—</span>
                )}
              </td>

              <td className="px-5 py-3.5 align-middle">
                <span className="text-sm leading-relaxed text-fg-muted">
                  {prop.description}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
