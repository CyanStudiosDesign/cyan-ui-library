"use client";

import React from "react";
import Spinner from "@/components/ui/spinner/Spinner";
import { CloudUpload, RefreshCw, Layers } from "lucide-react";

export function SpinnerDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Visual Option 1: Live Cloud Synchronization Feed Card */}
      <div className="relative overflow-hidden flex flex-col gap-4 p-6 bg-surface border-2 border-border rounded-3xl shadow-2xl">
        <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 h-24 w-24 rounded-full bg-primary/5 blur-xl pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-subtle text-primary rounded-xl shrink-0">
            <CloudUpload className="h-5 w-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-fg truncate">Cloud Assets</span>
            <span className="text-xs text-fg-subtle truncate">Pipeline validation in progress</span>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-canvas/60 border border-border/60 px-4 py-3.5 rounded-2xl mt-1">
          <Spinner size="md" />
          <span className="text-xs font-medium text-fg-muted tracking-wide animate-pulse">
            Syncing database cores...
          </span>
        </div>
      </div>
    </div>
  );
}

export function SpinnerCustomIconPreview() {
  return (
    <div className="w-full max-w-sm mx-auto mt-6">
      {/* Visual Option 2: High Performance Custom Processing Node */}
      <div className="relative overflow-hidden flex flex-col items-center text-center p-8 bg-surface border-2 border-border rounded-3xl shadow-2xl">
        <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-destructive/5 blur-2xl pointer-events-none" />
        
        <div className="mb-4 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-destructive/10 border border-destructive/20 text-[10px] font-bold text-destructive uppercase tracking-widest">
            <Layers className="h-3 w-3" /> Critical Loop
          </div>
          <h4 className="text-sm font-bold text-fg mt-1">Engine Core Reset</h4>
          <p className="text-xs text-fg-subtle max-w-50">
            Reallocating logical thread allocations dynamically.
          </p>
        </div>

        <div className="relative flex items-center justify-center p-6 bg-canvas/40 border border-border/40 rounded-full h-24 w-24 shadow-inner">
          <Spinner
            size={44}
            speed="fast"
            icon={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="animate-spin"
              >
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
            }
          />
        </div>
      </div>
    </div>
  );
}

export function SpinnerSizesPreview() {
  return (
    <div className="w-full max-w-sm mx-auto mt-6">
      {/* Visual Option 3: Balanced Systems Monitor Showcase */}
      <div className="relative overflow-hidden flex flex-col gap-5 p-6 bg-surface border-2 border-border rounded-3xl shadow-2xl">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-fg-subtle animate-spin [animation-duration:8s]" />
            <span className="text-xs font-bold uppercase tracking-wider text-fg-muted">
              Thread Grid Scaling
            </span>
          </div>
          <span className="text-[11px] font-mono bg-subtle px-2 py-0.5 rounded-md border border-border/60 text-fg-subtle">
            3 Scales
          </span>
        </div>

        <div className="grid grid-cols-3 items-center justify-items-center bg-canvas/40 border border-border/40 rounded-2xl p-4 divide-x divide-border/40">
          <div className="flex flex-col items-center gap-2 w-full">
            <Spinner size="sm"  />
            <span className="text-[10px] font-medium text-fg-subtle">Small</span>
          </div>
          <div className="flex flex-col items-center gap-2 w-full">
            <Spinner size="md"  />
            <span className="text-[10px] font-medium text-primary">Medium</span>
          </div>
          <div className="flex flex-col items-center gap-2 w-full">
            <Spinner size="lg"  />
            <span className="text-[10px] font-medium text-fg">Large</span>
          </div>
        </div>
      </div>
    </div>
  );
}