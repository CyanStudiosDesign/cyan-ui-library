"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useId, useLayoutEffect, useState } from "react";
import {
  Check,
  Copy,
  RotateCcw,
  Terminal,
  X,
} from "lucide-react";
import { CodeBlock } from "@/components/blocks/code-block";
import { CommandTabs } from "@/components/blocks/command-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import { LikeButton } from "@/components/effect/like-button";
import { useTheme } from "@/components/providers/theme";
import { InputLabel } from "@/components/ui/input-label";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Text } from "@/components/ui/typography";
import { Transition } from "@/lib/animate";
import { cn } from "@/lib/cn";
import { playSound, useSoundEngine } from "@/lib/sound-engine";
import {
  completeViewTransition,
  consumeComponentsReturnUrl,
  navigateWithViewTransition,
} from "@/lib/view-transition";
import { playgroundConfigMap } from "@/registry/_generated/playground-configs";
import { playgroundPreviewMap } from "@/registry/_generated/playground-previews";
import { componentDocs } from "@/registry/components";
import { previewMap } from "@/registry/previews";
import type { PlaygroundControl } from "@/registry/types";
import {
  normalizePlaygroundColor,
  PlaygroundColorInput,
} from "@/site/docs/components/PlaygroundColorInput";
import { PropsTable } from "@/site/docs/components/PropsTable";

function buildDefaults(
  controls: readonly PlaygroundControl[],
): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const control of controls) {
    defaults[control.name] = String(control.defaultValue);
  }
  return defaults;
}

function normalizeControlValue(
  control: PlaygroundControl,
  value: string,
  fallback: string,
): string {
  switch (control.type) {
    case "boolean":
      return value === "true" || value === "false" ? value : fallback;
    case "select":
      return control.options.some(([option]) => option === value)
        ? value
        : fallback;
    case "range": {
      const num = Number(value);
      if (!value.trim() || !Number.isFinite(num)) return fallback;
      const snapped = Math.round(num / control.step) * control.step;
      const clamped = Math.min(control.max, Math.max(control.min, snapped));
      return String(Number(clamped.toFixed(2)));
    }
    case "color":
      return normalizePlaygroundColor(value, fallback);
    case "text":
      return value;
  }
}

function NodeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4 text-emerald-400"
      fill="currentColor"
    >
      <path d="M11.998 1.5a1.5 1.5 0 0 0-.75.201L3.35 6.26A1.5 1.5 0 0 0 2.6 7.56v8.88a1.5 1.5 0 0 0 .75 1.3l7.898 4.56a1.5 1.5 0 0 0 1.5 0l7.898-4.56a1.5 1.5 0 0 0 .75-1.3V7.56a1.5 1.5 0 0 0-.75-1.3l-7.898-4.56a1.5 1.5 0 0 0-.75-.2Zm0 2.02 6.898 3.98v7.96l-6.898 3.98-6.898-3.98V7.5l6.898-3.98Z" />
    </svg>
  );
}

function CompositionTree({
  node,
  depth = 0,
}: {
  node: { name: string; children?: { name: string; children?: unknown[] }[] };
  depth?: number;
}) {
  return (
    <div className={depth > 0 ? "mt-1.5 border-l border-border pl-4" : ""}>
      <div className="inline-flex items-center gap-1.5 rounded-md bg-subtle/70 px-2 py-0.5 text-xs text-fg">
        <span>&lt;{node.name}&gt;</span>
      </div>
      {node.children?.map((child, idx) => (
        <CompositionTree
          key={`${child.name}-${idx}`}
          node={child as { name: string; children?: { name: string; children?: unknown[] }[] }}
          depth={depth + 1}
        />
      ))}
    </div>
  );
}

export default function UiComponentStudioPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { theme } = useTheme();
  const fieldBaseId = useId();
  const slug = params?.slug ?? "picker";
  const doc = componentDocs.find((item) => item.slug === slug);

  const playground = playgroundConfigMap[slug];
  const PlaygroundPreview = playgroundPreviewMap[slug];
  const firstPreviewKey = doc?.examples[0]?.previewKey;
  const FallbackPreview = firstPreviewKey
    ? previewMap[firstPreviewKey]
    : undefined;

  const controls = playground?.controls ?? [];
  const defaults = buildDefaults(controls);

  const [settings, setSettings] = useState<Record<string, string>>(defaults);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [variantIndex, setVariantIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [liked, setLiked] = useState(false);
  const { volume, setVolume } = useSoundEngine();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("cyan:liked-components");
      if (!raw) return;
      const list = JSON.parse(raw) as unknown;
      if (Array.isArray(list)) {
        setLiked(list.includes(slug));
      }
    } catch {
      // Ignore storage errors
    }
  }, [slug]);

  function handleToggleLike(next: boolean) {
    setLiked(next);
    try {
      const raw = window.localStorage.getItem("cyan:liked-components");
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      const set = new Set<string>(Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []);
      if (next) set.add(slug);
      else set.delete(slug);
      window.localStorage.setItem("cyan:liked-components", JSON.stringify([...set]));
    } catch {
      // Ignore storage errors
    }
  }

  useLayoutEffect(() => {
    completeViewTransition();
  }, []);

  const title = doc?.title ?? slug;
  const description =
    doc?.description ?? "Interactive component preview and live controls.";
  const importCode =
    doc?.usage.importCode ?? `import { ${title} } from "@/components/ui/${slug}";`;

  const examples = doc?.examples ?? [];
  const activeExample = examples[variantIndex] ?? examples[0];
  const VariantPreview = activeExample?.previewKey
    ? previewMap[activeExample.previewKey]
    : undefined;

  const snippet =
    variantIndex === 0
      ? playground
        ? playground.code(settings, importCode)
        : doc?.usage.exampleCode ?? `// ${title}`
      : activeExample?.code ?? `// ${title}`;

  const hasChanged = controls.some(
    (c) => (settings[c.name] ?? defaults[c.name]) !== defaults[c.name],
  );

  function updateSetting(control: PlaygroundControl, nextValue: string) {
    setSettings((prev) => ({
      ...prev,
      [control.name]: normalizeControlValue(
        control,
        nextValue,
        defaults[control.name],
      ),
    }));
  }

  function handleReset() {
    playSound("click");
    setSettings(defaults);
  }

  function handleBack() {
    playSound("click");
    const storedReturnUrl = consumeComponentsReturnUrl();
    let target = "/ui/components";

    if (typeof window !== "undefined") {
      if (document.referrer) {
        try {
          const refUrl = new URL(document.referrer);
          if (refUrl.origin === window.location.origin) {
            if (refUrl.pathname === "/ui/components") {
              target = storedReturnUrl ?? `${refUrl.pathname}${refUrl.search}`;
            } else {
              target = "/ui/components";
            }
          }
        } catch {
          target = storedReturnUrl ?? "/ui/components";
        }
      } else if (storedReturnUrl) {
        target = storedReturnUrl;
      }
    }

    navigateWithViewTransition(router, target, { scroll: false });
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      playSound("click");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen overflow-x-clip px-4 pb-24 pt-24 transition-colors duration-300 sm:px-8",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        {/* Main Studio Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-border bg-surface lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Left Stage */}
          <div className="relative flex min-h-[520px] min-w-0 flex-col justify-between overflow-hidden p-5">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <FluidButton
                material="clear"
                size="md"
                aria-label="Back to components"
                className="!w-10 !min-w-10 !px-0"
                onClick={handleBack}
              >
                <X className="size-4" />
              </FluidButton>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="inline-flex items-center rounded-full border border-border bg-subtle/60 p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setTab("preview");
                      playSound("tick", { volume: 0.4 });
                    }}
                    className={cn(
                      "rounded-full px-4 py-1.5 transition-colors",
                      tab === "preview"
                        ? "bg-canvas font-medium text-fg shadow-sm"
                        : "text-fg-muted hover:text-fg",
                    )}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab("code");
                      playSound("tick", { volume: 0.4 });
                    }}
                    className={cn(
                      "rounded-full px-4 py-1.5 transition-colors",
                      tab === "code"
                        ? "bg-canvas font-medium text-fg shadow-sm"
                        : "text-fg-muted hover:text-fg",
                    )}
                  >
                    Code
                  </button>
                </div>

                {examples.length > 1 && (
                  <div className="inline-flex items-center rounded-full border border-border bg-subtle/60 p-1 text-xs">
                    {examples.map((ex, idx) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => {
                          setVariantIndex(idx);
                          playSound("tick", { volume: 0.4 });
                        }}
                        className={cn(
                          "rounded-full px-2.5 py-1.5 font-mono transition-colors",
                          variantIndex === idx
                            ? "bg-canvas font-medium text-fg shadow-sm"
                            : "text-fg-muted hover:text-fg",
                        )}
                      >
                        v{idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-9" />
            </div>

            {/* Center Stage */}
            <div
              style={{ viewTransitionName: "component-preview" }}
              className="my-auto flex w-full min-w-0 items-center justify-center overflow-hidden py-8"
            >
              <Transition
                key={`${tab}-${variantIndex}-${replayKey}`}
                show
                type={["fade", "scale"]}
                duration={180}
                scale={0.97}
                className="flex w-full min-w-0 items-center justify-center"
              >
                {tab === "preview" ? (
                  <Suspense
                    fallback={
                      <div className="grid min-h-40 place-items-center text-sm text-fg-muted">
                        Loading preview…
                      </div>
                    }
                  >
                    {variantIndex === 0 && PlaygroundPreview ? (
                      <PlaygroundPreview values={settings} />
                    ) : VariantPreview ? (
                      <VariantPreview />
                    ) : FallbackPreview ? (
                      <FallbackPreview />
                    ) : (
                      <div className="text-sm text-fg-muted">
                        Interactive preview for {title}
                      </div>
                    )}
                  </Suspense>
                ) : (
                  <div className="w-full max-w-xl">
                    <CodeBlock
                      language="tsx"
                      filename={`${slug}.tsx`}
                      code={snippet}
                    />
                  </div>
                )}
              </Transition>
            </div>

            {/* Bottom-right quick actions */}
            <div className="flex items-center justify-end gap-2">
              <LikeButton
                liked={liked}
                onLikedChange={handleToggleLike}
                size="md"
                aria-label={`Like ${title}`}
              />
            </div>
          </div>

          {/* Right Inspector Sidebar */}
          <aside className="flex flex-col justify-between border-t border-border bg-surface p-5 lg:border-l lg:border-t-0">
            <div className="flex flex-col gap-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-medium text-fg">{title}</span>
                <div className="flex items-center gap-2">
                  {hasChanged && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 rounded-full bg-subtle px-2 py-0.5 text-[11px] text-fg-muted transition-colors hover:text-fg"
                    >
                      <RotateCcw className="size-2.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Copied Customize Controls from Playground */}
              {controls.map((control) => {
                if (control.when && !control.when(settings)) {
                  return null;
                }

                const value = settings[control.name] ?? defaults[control.name];
                const fieldId = `${fieldBaseId}-${control.name}`;

                if (control.type === "boolean") {
                  return (
                    <Switch
                      key={control.name}
                      label={control.label}
                      checked={value === "true"}
                      onChange={(next) => updateSetting(control, String(next))}
                      className="min-h-11 flex-row-reverse justify-between rounded-xl border border-border bg-subtle/40 px-3.5 py-2"
                    />
                  );
                }

                if (control.type === "select") {
                  return (
                    <div
                      key={control.name}
                      className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-subtle/40 px-3.5 py-2.5"
                    >
                      <label
                        htmlFor={fieldId}
                        className="text-xs font-medium text-fg-muted"
                      >
                        {control.label}
                      </label>
                      <Select
                        id={fieldId}
                        title={control.label}
                        value={value}
                        onValueChange={(next) => updateSetting(control, next)}
                      >
                        {control.options.map(([optValue, optLabel]) => (
                          <SelectItem key={optValue} value={optValue}>
                            {optLabel}
                          </SelectItem>
                        ))}
                      </Select>
                    </div>
                  );
                }

                if (control.type === "range") {
                  return (
                    <div
                      key={control.name}
                      className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-subtle/40 px-3.5 py-2.5"
                    >
                      <label
                        htmlFor={fieldId}
                        className="text-xs font-medium text-fg-muted"
                      >
                        {control.label}
                      </label>
                      <Slider
                        id={fieldId}
                        ariaLabel={control.label}
                        min={control.min}
                        max={control.max}
                        step={control.step}
                        height={32}
                        restHeight={8}
                        bars={22}
                        showValue
                        value={Number(value)}
                        onChange={(next) => updateSetting(control, String(next))}
                      />
                    </div>
                  );
                }

                if (control.type === "color") {
                  return (
                    <PlaygroundColorInput
                      key={control.name}
                      id={fieldId}
                      label={control.label}
                      value={value}
                      onChange={(next) => updateSetting(control, next)}
                    />
                  );
                }

                return (
                  <div
                    key={control.name}
                    className="rounded-xl border border-border bg-subtle/40 p-2"
                  >
                    <InputLabel
                      id={fieldId}
                      label={control.label}
                      size="sm"
                      value={value}
                      onChange={(event) =>
                        updateSetting(control, event.target.value)
                      }
                      className="[--input-label-bg:var(--color-surface)]"
                    />
                  </div>
                );
              })}

              {/* Unified Volume Control using Cyan Slider */}
              <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-subtle/40 px-3.5 py-2.5">
                <span className="text-xs font-medium text-fg-muted">
                  Volume
                </span>
                <Slider
                  ariaLabel="Master volume"
                  min={0}
                  max={100}
                  step={5}
                  height={32}
                  restHeight={8}
                  bars={22}
                  showValue
                  formatValue={(v) => `${v}%`}
                  value={Math.round(volume * 100)}
                  onChange={(next) => setVolume(next / 100)}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-inverse py-2.5 text-sm font-medium text-fg-inverse transition-opacity hover:opacity-90"
              >
                {copied ? (
                  <>
                    <Check className="size-4" />
                    <span>Copied code</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    <span>Copy component</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>

        {/* Lower Props Section */}
        <div className="rounded-[24px] border border-border bg-surface p-6">
          <div className="mb-5 flex flex-col gap-1">
            <Text variant="h2" className="text-lg font-medium text-fg">
              {title}
            </Text>
            <Text variant="muted" className="text-sm font-light text-fg-muted">
              {description}
            </Text>
          </div>

          <div className="mb-6">
            <CommandTabs
              className="max-w-none bg-canvas"
              items={[
                {
                  value: "terminal",
                  label: "Terminal",
                  icon: <Terminal className="size-4 text-fg-muted" />,
                  command: `npx cyan-ui-library@latest add ${slug}`,
                },
                {
                  value: "node",
                  label: "Node",
                  icon: <NodeIcon />,
                  command: `cyan ui ${slug}`,
                },
              ]}
            />
          </div>

          {doc?.props && doc.props.length > 0 && (
            <PropsTable props={doc.props} />
          )}

          {doc?.composition && (
            <div className="mt-10 rounded-2xl border border-border bg-surface/50 p-6">
              <Text variant="h2" className="text-lg font-medium text-fg">
                Component Hierarchy
              </Text>
              <Text variant="para" className="mt-1 text-xs text-fg-muted">
                Composable anatomy showing how subcomponents nest inside one another.
              </Text>
              <div className="mt-4 font-mono text-xs text-fg">
                <CompositionTree node={doc.composition} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
