"use client";

import {
  Activity,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FolderArchive,
  Globe,
  KeyRound,
  Lock,
  Radio,
  Server,
  ShieldCheck,
  Terminal,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { HarbourSymbol } from "./HarbourLogo";

export function HaV0Mark({ className }: { className?: string }) {
  return <HarbourSymbol className={cn("h-10 w-10", className)} />;
}

interface PlacedTile {
  id: string;
  label: string;
  icon: LucideIcon;
  dx: number;
  dy: number;
}

const CONSTELLATION_TILES: PlacedTile[] = [
  // col -4 (2 icons on left)
  { id: "graphql", label: "GraphQL", icon: Globe, dx: -620, dy: -115 },
  { id: "cli", label: "CLI", icon: Terminal, dx: -620, dy: 115 },
  // col -3
  { id: "keys", label: "Keys", icon: KeyRound, dx: -440, dy: -175 },
  { id: "hooks", label: "Hooks", icon: Webhook, dx: -440, dy: 0 },
  { id: "cloud", label: "Cloud", icon: Cloud, dx: -440, dy: 175 },
  // col -2
  { id: "postgres", label: "PostgreSQL", icon: Database, dx: -265, dy: -90 },
  { id: "functions", label: "Functions", icon: Terminal, dx: -265, dy: 90 },
  // col -1
  { id: "auth", label: "Auth", icon: ShieldCheck, dx: -105, dy: -165 },
  { id: "lock", label: "Secrets", icon: Lock, dx: -105, dy: 165 },
  // col +1
  { id: "apis", label: "APIs", icon: Code2, dx: 105, dy: -165 },
  { id: "schema", label: "Schema", icon: Braces, dx: 105, dy: 165 },
  // col +2
  { id: "realtime", label: "Realtime", icon: Radio, dx: 265, dy: -90 },
  { id: "storage", label: "Storage", icon: FolderArchive, dx: 265, dy: 90 },
  // col +3
  { id: "runtime", label: "Runtime", icon: Cpu, dx: 440, dy: -175 },
  { id: "server", label: "Server", icon: Server, dx: 440, dy: 0 },
  { id: "logs", label: "Logs", icon: Activity, dx: 440, dy: 175 },
  // col +4 (2 icons on right)
  { id: "sdk", label: "SDK", icon: Code2, dx: 620, dy: -115 },
  { id: "edge-r", label: "Files", icon: FileCode2, dx: 620, dy: 115 },
];

const CARD_TILES: PlacedTile[] = [
  { id: "c-auth", label: "Auth", icon: ShieldCheck, dx: -58, dy: -66 },
  { id: "c-lock", label: "Secrets", icon: Lock, dx: -58, dy: 66 },
  { id: "c-apis", label: "APIs", icon: Code2, dx: 58, dy: -66 },
  { id: "c-schema", label: "Schema", icon: Braces, dx: 58, dy: 66 },
  { id: "c-pg", label: "PostgreSQL", icon: Database, dx: -118, dy: -32 },
  { id: "c-fn", label: "Functions", icon: Terminal, dx: -118, dy: 32 },
  { id: "c-rt", label: "Realtime", icon: Radio, dx: 118, dy: -32 },
  { id: "c-st", label: "Storage", icon: FolderArchive, dx: 118, dy: 32 },
  { id: "c-hooks", label: "Hooks", icon: Webhook, dx: -176, dy: 0 },
  { id: "c-srv", label: "Server", icon: Server, dx: 176, dy: 0 },
];

export function HarbourCardConstellation() {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden select-none">
      {CARD_TILES.map((tile) => {
        const Icon = tile.icon;
        return (
          <div
            key={tile.id}
            style={{
              left: `calc(50% + ${tile.dx}px)`,
              top: `calc(50% + ${tile.dy}px)`,
            }}
            className="group/icon absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center hover:z-30"
          >
            <FluidButton
              material="clear"
              size="sm"
              interaction="follow"
              shadow={0}
              refraction={0.4}
              aria-label={tile.label}
              onClick={() => playSound("click")}
              className="!h-10 !w-10 !min-w-10 !rounded-xl !px-0 !text-fg shrink-0"
            >
              <Icon className="h-4 w-4" />
            </FluidButton>
            <span className="pointer-events-none absolute top-full mt-1.5 whitespace-nowrap text-[11px] font-medium tracking-tight text-fg opacity-0 transition-opacity duration-200 group-hover/icon:opacity-100">
              {tile.label}
            </span>
          </div>
        );
      })}

      {/* Center Logo */}
      <div
        style={{ left: "50%", top: "50%" }}
        className="absolute  -translate-x-1/2 -translate-y-1/2"
      >
        <FluidButton
          material="tinted"
          color="#09090b"
          size="md"
          interaction="follow"
          shadow={0}
          refraction={0.45}
          aria-label="Harbour"
          onClick={() => playSound("click")}
          className="!h-12 !w-12 !min-w-12 !rounded-2xl !px-0 !text-white"
        >
          <HaV0Mark className="h-6 w-6" />
        </FluidButton>
      </div>

      {/* Radial Vignette fading edges into card canvas */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 68% 76% at 50% 50%, transparent 32%, var(--color-canvas) 95%)",
        }}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </div>
  );
}

export default function HarbourHeroIcons() {
  return (
    <div className="relative mt-2 mb-3 w-screen overflow-hidden select-none">
      {/* Constellation placement across all screen sizes */}
      <div className="relative mx-auto h-[38vh] min-h-[340px] max-h-[420px] w-full overflow-hidden md:h-[50vh] md:min-h-[440px] md:max-h-[540px]">
        <div className="absolute inset-0 scale-[0.76] origin-center md:scale-100">
          {CONSTELLATION_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.id}
                style={{
                  left: `calc(50% + ${tile.dx}px)`,
                  top: `calc(50% + ${tile.dy}px)`,
                }}
                className="group/icon absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              >
                <FluidButton
                  material="clear"
                  size="xl"
                  interaction="follow"
                  shadow={0}
                  refraction={0.45}
                  aria-label={tile.label}
                  onClick={() => playSound("click")}
                  className="!h-20 !w-20 !min-w-20 !rounded-3xl !px-0 !text-fg shrink-0"
                >
                  <Icon className="h-7 w-7" />
                </FluidButton>
                <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap text-xs font-medium tracking-tight text-fg opacity-0 transition-opacity duration-200 group-hover/icon:opacity-100">
                  {tile.label}
                </span>
              </div>
            );
          })}

          {/* Center (0, 0) Harbour Logo */}
          <div
            style={{ left: "50%", top: "50%" }}
            className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
          >
            <FluidButton
              material="tinted"
              color="#09090b"
              size="xl"
              interaction="follow"
              shadow={0}
              refraction={0.5}
              aria-label="Harbour"
              onClick={() => playSound("click")}
              className="!h-24 !w-24 !min-w-24 !rounded-3xl !px-0 !text-white"
            >
              <HaV0Mark className="h-11 w-11" />
            </FluidButton>
          </div>
        </div>

        {/* Horizontal edge fade only (no darkening on top side) */}
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to right, var(--harbour-bg, var(--color-canvas)) 0%, transparent 18%, transparent 82%, var(--harbour-bg, var(--color-canvas)) 100%)",
          }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        {/* Stronger bottom gradient so icons near the bottom fade cleanly into black/bg */}
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to top, var(--harbour-bg, var(--color-canvas)) 0%, color-mix(in srgb, var(--harbour-bg, var(--color-canvas)) 88%, transparent) 26%, transparent 62%)",
          }}
          className="pointer-events-none absolute inset-0 z-[25]"
        />
      </div>
    </div>
  );
}
