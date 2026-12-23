"use client";

import { useMemo, useState, type ReactNode } from "react";
import { TreeFolder, TreeItem, TreeView } from "@/components/ui/tree-view";
import { Text } from "@/components/ui/typography";
import { WavyNavbar } from "@/components/ui/wavy-navbar";
import { CodeBlock } from "./CodeBlock";
import type { InstallationFile } from "./installation-files";

interface TreeNode {
  name: string;
  path: string;
  file?: InstallationFile;
  children: Map<string, TreeNode>;
}

function buildFileTree(files: InstallationFile[]): TreeNode {
  const root: TreeNode = { name: "", path: "", children: new Map() };
  for (const file of files) {
    const parts = file.path.split("/");
    let current = root;
    let acc = "";
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      acc = acc ? `${acc}/${part}` : part;
      let next = current.children.get(part);
      if (!next) {
        next = {
          name: part,
          path: acc,
          file: i === parts.length - 1 ? file : undefined,
          children: new Map(),
        };
        current.children.set(part, next);
      }
      current = next;
    }
  }
  return root;
}

function collectFolderIds(node: TreeNode, ids: string[] = []): string[] {
  for (const child of node.children.values()) {
    if (!child.file && child.children.size > 0) {
      ids.push(child.path);
      collectFolderIds(child, ids);
    }
  }
  return ids;
}

function renderTreeNodes(
  node: TreeNode,
  selectedPath: string,
  onSelect: (path: string) => void,
): ReactNode[] {
  return [...node.children.values()].map((child) => {
    if (child.file) {
      return (
        <TreeItem
          key={child.path}
          label={child.name}
          selected={selectedPath === child.path}
          onClick={() => onSelect(child.path)}
        />
      );
    }

    return (
      <TreeFolder key={child.path} id={child.path} label={child.name}>
        {renderTreeNodes(child, selectedPath, onSelect)}
      </TreeFolder>
    );
  });
}

export function InstallationSection({
  cliCommand,
  files,
  packages,
  manualSteps,
}: {
  cliCommand: string;
  files: InstallationFile[];
  packages?: string[];
  manualSteps?: string[];
}) {
  const [mode, setMode] = useState<"cli" | "manual">("cli");
  const [selectedPath, setSelectedPath] = useState<string>(files[0]?.path ?? "");

  const tree = useMemo(() => buildFileTree(files), [files]);
  const defaultOpenIds = useMemo(
    () => ["required-files", ...collectFolderIds(tree)],
    [tree],
  );
  const selectedFile = files.find((f) => f.path === selectedPath) ?? files[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="w-fit">
        <WavyNavbar
          aria-label="Installation method"
          size="sm"
          items={[
            { value: "cli", label: "CLI" },
            { value: "manual", label: "Manual" },
          ]}
          value={mode}
          onValueChange={(next) => {
            if (next === "cli" || next === "manual") setMode(next);
          }}
        />
      </div>

      {mode === "cli" ? (
        <CodeBlock code={cliCommand} language="terminal" />
      ) : (
        <div className="flex flex-col gap-4">
          {packages && packages.length > 0 ? (
            <div className="flex flex-col gap-2">
              <Text variant="small" className="font-medium text-fg">
                Install dependencies
              </Text>
              <CodeBlock
                code={`npm install ${packages.join(" ")}`}
                language="terminal"
              />
            </div>
          ) : null}

          {files.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(220px,260px)_minmax(0,1fr)]">
              <div className="rounded-lg border border-border bg-surface p-2">
                <TreeView
                  label="Required files"
                  defaultOpenIds={defaultOpenIds}
                >
                  {renderTreeNodes(tree, selectedFile?.path ?? "", setSelectedPath)}
                </TreeView>
              </div>

              {selectedFile ? (
                <div className="flex min-w-0 flex-col gap-2">
                  <div className="rounded-t-lg border border-b-0 border-border bg-surface px-3 py-2 font-mono text-xs text-fg-muted">
                    {selectedFile.path}
                  </div>
                  <CodeBlock
                    code={selectedFile.code}
                    language={selectedFile.language}
                    className="-mt-2 rounded-t-none"
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {manualSteps?.length ? (
            <ol className="flex list-decimal flex-col gap-2 pl-6">
              {manualSteps.map((step) => (
                <li key={step} className="text-fg-muted">
                  <Text variant="muted">{step}</Text>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      )}
    </div>
  );
}
