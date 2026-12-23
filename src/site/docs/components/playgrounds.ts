import type { ComponentType } from "react";
import { WavyNavbarPlayground } from "./WavyNavbarPlayground";
import { ActionButtonPlayground } from "./ActionButtonPlayground";
import { BranchedMenuPlayground } from "./BranchedMenuPlayground";
import { OnThisPagePlayground } from "./OnThisPagePlayground";
import { GlassButtonPlayground } from "./GlassButtonPlayground";
import { TerminalPlayPlayground } from "./TerminalPlayPlayground";
import { KeyRevealPlayground } from "./KeyRevealPlayground";

// Optional custom playground overrides (components with `playground` in *.meta.ts use UniversalPlayground automatically).
export const componentPlaygrounds: Partial<Record<string, ComponentType<{ importCode: string }>>> = {
  "action-button": ActionButtonPlayground,
  "branched-menu": BranchedMenuPlayground,
  "glass-button": GlassButtonPlayground,
  "wavy-navbar": WavyNavbarPlayground,
  "terminal-play": TerminalPlayPlayground,
  "key-reveal": KeyRevealPlayground,
  "on-this-page": OnThisPagePlayground,
};
