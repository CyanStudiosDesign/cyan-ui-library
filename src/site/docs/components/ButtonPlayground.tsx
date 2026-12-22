"use client";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = { wavy: "false" };
const controls = [{ name: "wavy", label: "Wavy motion" }] as const;

export function ButtonPlayground({ importCode }: { importCode: string }) {
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (_, value) =>
    String(value === "true"),
  );
  const wavy = settings.wavy === "true";
  return (
    <ComponentPlayground title="Button"
      preview={<Button wavy={wavy}>Save changes</Button>}
      code={`${importCode}\n\n<Button${wavy ? " wavy" : ""}>Save changes</Button>`}
      reset={reset} changed={changed}>
      <Switch label={controls[0].label} checked={wavy}
        onChange={(next) => setSetting(controls[0], String(next))}
        className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2" />
    </ComponentPlayground>
  );
}
