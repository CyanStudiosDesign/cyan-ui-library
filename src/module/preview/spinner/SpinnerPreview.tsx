"use client";

import React from "react";
import Spinner from "@/components/ui/spinner/Spinner";
import { CloudUpload, RefreshCw, Layers } from "lucide-react";

export function SpinnerDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex items-center justify-center p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xs mx-auto">
        <Spinner size="lg" label="Syncing database cores..." />
      </div>
    </div>
  );
}

export function SpinnerCustomIconPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      {/* High Performance Custom Processing Node Override */}
      <div className="relative overflow-hidden flex flex-col items-center text-center p-8 bg-surface border border-border rounded-3xl shadow-sm">
        <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-destructive/5 blur-2xl pointer-events-none" />
        
        <div className="mb-4 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-destructive/10 border border-destructive/20 text-[10px] font-bold text-destructive uppercase tracking-widest">
            <Layers className="h-3 w-3" /> Critical Loop
          </div>
          <h4 className="text-sm font-bold text-fg mt-1">Engine Core Reset</h4>
          <p className="text-xs text-fg-subtle">
            Reallocating logical thread allocations dynamically.
          </p>
        </div>

        <div className="relative flex items-center justify-center p-6 bg-canvas/40 border border-border/40 rounded-full h-24 w-24">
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
    <div className="w-full max-w-sm mx-auto">
      <div className="relative overflow-hidden flex flex-col gap-5 p-6 bg-surface border border-border rounded-3xl shadow-sm">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-fg-subtle animate-spin [animation-duration:8s]" />
            <span className="text-xs font-bold uppercase tracking-wider text-fg-muted">
              Thread Grid Scaling
            </span>
          </div>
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

// --- Add-on Section: Extra Combined Document Previews ---
export function SpinnerVariantsPreview() {
  return (
    <div className="flex flex-wrap gap-8 items-center justify-center w-full max-w-xl mx-auto">
      {/* Category 1: Progress Indicator with Text Label */}
      <div className="flex flex-col items-center gap-2 p-4 bg-surface border border-border rounded-xl max-w-xs w-full shadow-sm">
        <span className="text-xs font-semibold text-fg-muted">Accessible Labeled Status</span>
        <Spinner size="md" label="Loading dashboard assets..." />
      </div>

      {/* Category 2: Node Replacement utilizing custom vector layout override */}
      <div className="flex flex-col items-center gap-2 p-4 bg-surface border border-border rounded-xl max-w-xs w-full shadow-sm">
        <span className="text-xs font-semibold text-fg-muted">Custom Vector Core Override</span>
        <Spinner 
          size={36} 
          speed="fast" 
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
            </svg>
          } 
        />
      </div>
    </div>
  );
}

export function SpinnerScalesPreview() {
  return (
    <div className="flex items-center gap-4 p-4 bg-surface border border-border rounded-xl w-max mx-auto shadow-sm">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  );
}