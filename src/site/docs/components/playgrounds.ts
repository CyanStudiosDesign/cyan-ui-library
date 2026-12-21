import type { ComponentType } from "react";
import { ActionButtonPlayground } from "./ActionButtonPlayground";
import { BranchedMenuPlayground } from "./BranchedMenuPlayground";
import { OnThisPagePlayground } from "./OnThisPagePlayground";
import { GlassButtonPlayground } from "./GlassButtonPlayground";
import { TerminalPlayPlayground } from "./TerminalPlayPlayground";
import { KeyRevealPlayground } from "./KeyRevealPlayground";

// Register each component's playground alongside its docs entry.
export const componentPlaygrounds: Partial<Record<string, ComponentType<{ importCode: string }>>> = {
  "action-button": ActionButtonPlayground,
  "branched-menu": BranchedMenuPlayground,
  "glass-button": GlassButtonPlayground,
  "terminal-play": TerminalPlayPlayground,
  "key-reveal": KeyRevealPlayground,
  "on-this-page": OnThisPagePlayground,
};
