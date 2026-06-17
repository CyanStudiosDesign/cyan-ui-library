"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardMedia,
  CardAction,
} from "@/components/ui/card/Card";

// --- Variant 1: Default Card (Standard Content Showcase) ---
export function CardDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Card size="md" variant="default">
        <CardMedia 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60" 
          alt="Developer Workspace" 
        />
        <CardHeader>
          <CardTitle>Web Development 101</CardTitle>
          <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>
        </CardHeader>
        <CardContent>
          Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.
        </CardContent>
        <CardFooter>
          <CardAction>Get Started</CardAction>
        </CardFooter>
      </Card>
    </div>
  );
}

// --- Variant 2: Interactive (Pressable with Lift Effect) ---
export function CardInteractivePreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Card size="sm" isPressable hoverEffect="lift">
        <CardHeader>
          <CardTitle>Interactive Frame</CardTitle>
          <CardDescription>Click or tap to interact.</CardDescription>
        </CardHeader>
        <CardContent className="text-xs">
          Features an active scaling transformation along with a high-emphasis hovering lift animation.
        </CardContent>
      </Card>
    </div>
  );
}

// --- Variant 3: Glassmorphism Effect (Glow On Hover) ---
export function CardGlassPreview() {
  return (
    <div className="w-full max-w-md p-6 bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-xl mx-auto">
      <Card size="md" variant="glass" hoverEffect="glow">
        <CardHeader>
          <CardTitle>Glass Effect</CardTitle>
          <CardDescription>Backdrop blur panel styling.</CardDescription>
        </CardHeader>
        <CardContent>
          Blends into vibrant color layers with ambient glowing outlines upon hovering indicators.
        </CardContent>
      </Card>
    </div>
  );
}

// --- Variant 4: Horizontal Layout (Bordered) ---
export function CardHorizontalPreview() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card size="lg" layout="horizontal" variant="bordered">
        <CardMedia 
          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60" 
          alt="Code on Monitor"
          aspectRatio="square" 
        />
        <div className="flex flex-col flex-1">
          <CardHeader>
            <CardTitle>Feed View</CardTitle>
            <CardDescription>Side-by-side content orientation.</CardDescription>
          </CardHeader>
          <CardContent>
            Optimized block composition built for search dashboard rows.
          </CardContent>
        </div>
      </Card>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function CardLayoutsPreview() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Vertical Columns (sm size)</span>
        <Card size="sm" variant="default">
          <CardMedia src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60" />
          <CardHeader>
            <CardTitle>Standard Post</CardTitle>
            <CardDescription>Stacked card block sample.</CardDescription>
          </CardHeader>
          <CardContent>Quick column content block layout details here.</CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Horizontal Row (lg size)</span>
        <Card size="lg" layout="horizontal" variant="bordered">
          <CardMedia 
            src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60" 
            aspectRatio="square" 
          />
          <div className="flex flex-col flex-1">
            <CardHeader>
              <CardTitle>Feed View</CardTitle>
              <CardDescription>Side-by-side content orientation.</CardDescription>
            </CardHeader>
            <CardContent>Optimized block composition built for search dashboard rows.</CardContent>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function CardStylesPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto">
      <Card size="md" variant="glass" hoverEffect="glow">
        <CardHeader>
          <CardTitle>Glass Effect</CardTitle>
          <CardDescription>Backdrop blur panel styling.</CardDescription>
        </CardHeader>
        <CardContent>Blends into vibrant color layers with ambient glowing outlines upon hovering indicators.</CardContent>
      </Card>

      <Card size="md" isPressable hoverEffect="lift">
        <CardHeader>
          <CardTitle>Pressable Target</CardTitle>
          <CardDescription>Click or tap anywhere.</CardDescription>
        </CardHeader>
        <CardContent>Transforms your block into an organic button with press compression triggers and lift offsets.</CardContent>
      </Card>
    </div>
  );
}