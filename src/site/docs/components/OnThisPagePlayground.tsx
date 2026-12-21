"use client";

import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { OnThisPagePreview } from "@/registry/previews/on-this-page/OnThisPagePreview";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = { showNumbers: "true", lineWidth: "32" };
const controls = [{ name: "showNumbers" }, { name: "lineWidth" }] as const;

export function OnThisPagePlayground({ importCode }: { importCode: string }) {
  const { settings, setSetting, changed, reset } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if (control.name === "showNumbers") return String(value !== "false");
    return /^\d+$/.test(value) ? String(Math.max(12, Math.min(64, Number(value)))) : defaults.lineWidth;
  });
  const showNumbers = settings.showNumbers === "true";
  const lineWidth = Number(settings.lineWidth);

  return (
    <ComponentPlayground
      title="On This Page"
      preview={<OnThisPagePreview showNumbers={showNumbers} lineWidth={lineWidth} />}
      code={`${importCode}

const sections = [
  { id: "overview", title: "Overview" },
  { id: "materials", title: "Materials" },
];

<OnThisPage sections={sections}${showNumbers ? "" : " showNumbers={false}"}${settings.lineWidth === defaults.lineWidth ? "" : ` lineWidth={${lineWidth}}`} />
<section id="overview" className="scroll-mt-24">Project overview</section>
<section id="materials" className="scroll-mt-24">Materials and finishes</section>`}
      changed={changed}
      reset={reset}
    >
      <Switch
          label="Show numbers"
          checked={showNumbers}
          onChange={(checked) => setSetting(controls[0], String(checked))}
          className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2"
      />
      <div className="flex min-w-0 flex-col gap-1 rounded-md bg-subtle px-3 py-2.5">
        <span className="text-xs font-medium text-fg-muted">Line width</span>
        <Slider ariaLabel="Line width" min={12} max={64} value={lineWidth}
          height={36} restHeight={9} bars={24} showValue
          formatValue={(value) => `${value} px`}
          onChange={(value) => setSetting(controls[1], String(value))}
        />
      </div>
    </ComponentPlayground>
  );
}
