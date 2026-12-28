"use client";

import { useState } from "react";
import { Highlight } from "prism-react-renderer";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";
import { Select, SelectItem } from "@/components/ui/select";

export type CodeLanguage =
  | "html"
  | "xml"
  | "svg"
  | "mathml"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "jsx"
  | "tsx"
  | "flow"
  | "coffeescript"
  | "actionscript"
  | "python"
  | "c"
  | "cpp"
  | "objectivec"
  | "go"
  | "rust"
  | "swift"
  | "kotlin"
  | "reason"
  | "json"
  | "yaml"
  | "graphql"
  | "sql"
  | "markdown"
  | "regex"
  | "text"
  | "plaintext"
  | "bash"
  | "terminal";

const LANGUAGES: Record<CodeLanguage, { label: string; prism: string }> = {
  // Web
  html: { label: "HTML", prism: "markup" },
  xml: { label: "XML", prism: "xml" },
  svg: { label: "SVG", prism: "svg" },
  mathml: { label: "MathML", prism: "mathml" },
  css: { label: "CSS", prism: "css" },
  // JavaScript family
  javascript: { label: "JavaScript", prism: "javascript" },
  typescript: { label: "TypeScript", prism: "typescript" },
  react: { label: "React (JSX)", prism: "jsx" },
  jsx: { label: "JSX", prism: "jsx" },
  tsx: { label: "TSX", prism: "tsx" },
  flow: { label: "Flow", prism: "flow" },
  coffeescript: { label: "CoffeeScript", prism: "coffeescript" },
  actionscript: { label: "ActionScript", prism: "actionscript" },
  // General and systems
  python: { label: "Python", prism: "python" },
  c: { label: "C", prism: "c" },
  cpp: { label: "C++", prism: "cpp" },
  objectivec: { label: "Objective-C", prism: "objectivec" },
  go: { label: "Go", prism: "go" },
  rust: { label: "Rust", prism: "rust" },
  swift: { label: "Swift", prism: "swift" },
  kotlin: { label: "Kotlin", prism: "kotlin" },
  reason: { label: "Reason", prism: "reason" },
  // Data and query
  json: { label: "JSON", prism: "json" },
  yaml: { label: "YAML", prism: "yaml" },
  graphql: { label: "GraphQL", prism: "graphql" },
  sql: { label: "SQL", prism: "sql" },
  // Other
  markdown: { label: "Markdown", prism: "markdown" },
  regex: { label: "Regex", prism: "regex" },
  text: { label: "Plain text", prism: "plaintext" },
  plaintext: { label: "Plain text", prism: "plaintext" },
  bash: { label: "Bash", prism: "bash" },
  terminal: { label: "Terminal", prism: "bash" },
};

function getLanguageMeta(language: string): { label: string; prism: string } {
  return (
    LANGUAGES[language as CodeLanguage] ?? {
      label: language || "Plain text",
      prism: language || "plaintext",
    }
  );
}

export type CodeVariant = { language: CodeLanguage; code: string };

export type CodeBlockProps = {
  code?: string;
  language?: CodeLanguage;
  /** Two or more snippets add a language select to the header. */
  variants?: CodeVariant[];
  onLanguageChange?: (language: CodeLanguage) => void;
  filename?: string;
  startLine?: number;
  showLineNumbers?: boolean;
  /** Line numbers as displayed, so they respect startLine. */
  highlightedLines?: number[];
  addedLines?: number[];
  removedLines?: number[];
  indentGuides?: boolean;
  showHeader?: boolean;
  className?: string;
};

// Editor-like token colours for light and dark.
const COMMENT = "italic text-[#6e7781] dark:text-[#8b949e]";
const KEYWORD = "text-[#cf222e] dark:text-[#ff7b72]";
const STRING = "text-[#0a6e31] dark:text-[#a5d6ff]";
const NUMBER = "text-[#0550ae] dark:text-[#79c0ff]";
const FUNCTION = "text-[#8250df] dark:text-[#d2a8ff]";
const TYPE = "text-[#953800] dark:text-[#ffa657]";
const TAG = "text-[#116329] dark:text-[#7ee787]";

const TOKEN_COLORS: Record<string, string> = {
  comment: COMMENT,
  prolog: COMMENT,
  doctype: COMMENT,
  keyword: KEYWORD,
  operator: KEYWORD,
  important: KEYWORD,
  atrule: KEYWORD,
  string: STRING,
  char: STRING,
  "attr-value": STRING,
  "template-string": STRING,
  "triple-quoted-string": STRING,
  number: NUMBER,
  boolean: NUMBER,
  constant: NUMBER,
  "attr-name": NUMBER,
  property: NUMBER,
  function: FUNCTION,
  decorator: FUNCTION,
  "class-name": TYPE,
  builtin: TYPE,
  "maybe-class-name": TYPE,
  tag: TAG,
  selector: TAG,
  punctuation: "text-fg-muted",
};

// One colour per nesting depth, repeating.
const GUIDES = [
  "border-sky-500/40",
  "border-violet-500/40",
  "border-amber-500/40",
  "border-emerald-500/40",
];

// The most specific token type wins.
function colorFor(types: string[]) {
  for (let i = types.length - 1; i >= 0; i--) {
    if (TOKEN_COLORS[types[i]]) return TOKEN_COLORS[types[i]];
  }
  return undefined;
}

const indentOf = (line: string) => line.length - line.trimStart().length;

export function CodeBlock({
  code = "",
  language = "react",
  variants,
  onLanguageChange,
  filename,
  startLine = 1,
  showLineNumbers = true,
  highlightedLines = [],
  addedLines = [],
  removedLines = [],
  indentGuides = false,
  showHeader = true,
  className,
}: CodeBlockProps) {
  const [picked, setPicked] = useState<CodeLanguage>();
  const [copied, setCopied] = useState(false);

  const active = variants?.find((variant) => variant.language === picked) ??
    variants?.[0] ?? { language, code };
  const source = active.code.replace(/\t/g, "  ").replace(/\n+$/, "");
  const lines = source.split("\n");

  // The smallest indent in the snippet is one level.
  const indents = lines
    .filter((line) => line.trim())
    .map(indentOf)
    .filter((n) => n > 1);
  const unit = indents.length ? Math.min(...indents) : 2;
  // Blank lines keep the guides of the next line with text.
  const depths = lines.map((_, i) =>
    Math.floor(
      indentOf(lines.slice(i).find((line) => line.trim()) ?? "") / unit
    )
  );

  const hasDiff = addedLines.length > 0 || removedLines.length > 0;
  const gutter = `${String(startLine + lines.length - 1).length}ch`;

  async function copy() {
    // Copy the resulting code, without the removed lines.
    const text = lines
      .filter((_, i) => !removedLines.includes(startLine + i))
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure
      className={cn(
        "w-full rounded-radius border border-border bg-surface text-left",
        className
      )}
    >
      {showHeader && (
        <figcaption className="flex min-h-12 items-center gap-3 rounded-t-[inherit] border-b border-border bg-subtle px-3 py-1">
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-fg-muted">
            {filename ?? LANGUAGES[active.language].label}
          </span>
          {variants && variants.length > 1 && (
            <div className="w-40 shrink-0">
              <Select
                title="Language"
                value={active.language}
                onValueChange={(next) => {
                  setPicked(next as CodeLanguage);
                  onLanguageChange?.(next as CodeLanguage);
                }}
              >
                {variants.map((variant) => (
                  <SelectItem key={variant.language} value={variant.language}>
                    {getLanguageMeta(variant.language).label}
                  </SelectItem>
                ))}
              </Select>
            </div>
          )}
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy code"}
            className="shrink-0 rounded-radius p-2 text-fg-muted hover:bg-surface hover:text-fg focus-ring-visible"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Code copied" : ""}
          </span>
        </figcaption>
      )}

      <Highlight
        code={source}
        language={getLanguageMeta(active.language).prism}
        theme={{ plain: {}, styles: [] }}
      >
        {({ tokens, getTokenProps }) => (
          <pre
            tabIndex={0}
            aria-label={
              filename ?? `${getLanguageMeta(active.language).label} code`
            }
            className="overflow-x-auto py-3 font-mono text-[13px] leading-6 text-fg focus-ring-visible"
          >
            <code className="block w-max min-w-full">
              {tokens.map((line, i) => {
                const number = startLine + i;
                const added = addedLines.includes(number);
                const removed = removedLines.includes(number);
                const highlighted = highlightedLines.includes(number);
                return (
                  <span
                    key={i}
                    className={cn(
                      "flex border-l-2 border-transparent pr-4",
                      highlighted && "border-primary bg-primary/10",
                      added && "border-emerald-500 bg-emerald-500/10",
                      removed && "border-rose-500 bg-rose-500/10"
                    )}
                  >
                    {showLineNumbers && (
                      <span
                        aria-hidden="true"
                        className="ml-3 shrink-0 select-none text-right text-fg-subtle"
                        style={{ width: gutter }}
                      >
                        {number}
                      </span>
                    )}
                    {hasDiff ? (
                      <span className="w-8 shrink-0 select-none text-center">
                        {added ? "+" : removed ? "−" : ""}
                        {(added || removed) && (
                          <span className="sr-only">
                            {added ? " added" : " removed"}
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="w-4 shrink-0" />
                    )}
                    <span className="relative whitespace-pre">
                      {indentGuides &&
                        Array.from({ length: depths[i] }, (_, level) => (
                          <span
                            key={level}
                            aria-hidden="true"
                            className={cn(
                              "absolute inset-y-0 border-l",
                              GUIDES[level % GUIDES.length]
                            )}
                            style={{ left: `${level * unit}ch` }}
                          />
                        ))}
                      {line.map((token, key) => (
                        <span key={key} className={colorFor(token.types)}>
                          {getTokenProps({ token }).children}
                        </span>
                      ))}
                    </span>
                  </span>
                );
              })}
            </code>
          </pre>
        )}
      </Highlight>
    </figure>
  );
}
