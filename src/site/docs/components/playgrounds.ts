import type { ComponentType } from "react";
import { WavyNavbarPlayground } from "./WavyNavbarPlayground";
import { ButtonPlayground } from "./ButtonPlayground";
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
  button: ButtonPlayground,
  "wavy-navbar": WavyNavbarPlayground,
  "terminal-play": TerminalPlayPlayground,
  "key-reveal": KeyRevealPlayground,
  "on-this-page": OnThisPagePlayground,
};
