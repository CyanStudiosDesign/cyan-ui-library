"use client";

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
    <div className="w-full max-w-md">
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
    <div className="w-full max-w-sm">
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
    <div className="w-full max-w-md p-6 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-xl">
      <Card size="md" variant="glass" hoverEffect="glow">
        <CardHeader>
          <CardTitle>Glassmorphism Effect</CardTitle>
          <CardDescription>A beautiful backdrop-blur style for premium overlay blocks.</CardDescription>
        </CardHeader>
        <CardContent>
          Blends natively with colorful background environments using opacity-70 layers and subtle focus highlights.
        </CardContent>
      </Card>
    </div>
  );
}

// --- Variant 4: Horizontal Layout (Bordered) ---
export function CardHorizontalPreview() {
  return (
    <div className="w-full max-w-2xl">
      <Card size="lg" layout="horizontal" variant="bordered">
        <CardMedia 
          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60" 
          alt="Code on Monitor"
          aspectRatio="square" 
        />
        <div className="flex flex-col flex-1">
          <CardHeader>
            <CardTitle>System Architecture</CardTitle>
            <CardDescription>Horizontal list-item card representation.</CardDescription>
          </CardHeader>
          <CardContent>
            Optimized layout structures built specifically for search lists, dashboards, and feed rows.
          </CardContent>
        </div>
      </Card>
    </div>
  );
}