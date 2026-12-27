"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardHoverEffect,
  type CardSize,
  type CardVariant,
} from "./Card";

export {
  CardDefaultPreview,
  CardFluidPreview,
  CardInteractivePreview,
} from "@/registry/previews/card/CardPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant || "default") as CardVariant;
  const size = (values.size || "md") as CardSize;
  const fluid = values.fluid === "true";
  const hoverEffect = (values.hoverEffect || "lift") as CardHoverEffect;

  return (
    <div className="w-full max-w-sm mx-auto">
      <Card
        variant={variant}
        size={size}
        fluid={fluid}
        hoverEffect={hoverEffect}
      >
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
          <CardAction className="border-0 bg-transparent px-0 text-xs font-medium text-fg-muted hover:bg-transparent hover:text-fg hover:underline">
            Sign Up
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <div className="grid gap-1.5">
              <label className="text-xs font-medium text-fg" htmlFor="pg-card-email">
                Email
              </label>
              <input
                id="pg-card-email"
                type="email"
                placeholder="m@example.com"
                className="h-9 w-full rounded-md border border-border bg-canvas px-3 text-sm text-fg placeholder:text-fg-subtle outline-none focus:border-border-strong"
              />
            </div>
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-fg" htmlFor="pg-card-pass">
                  Password
                </label>
                <span className="text-xs text-fg-muted hover:underline cursor-pointer">
                  Forgot?
                </span>
              </div>
              <input
                id="pg-card-pass"
                type="password"
                placeholder="••••••••"
                className="h-9 w-full rounded-md border border-border bg-canvas px-3 text-sm text-fg placeholder:text-fg-subtle outline-none focus:border-border-strong"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <button
            type="button"
            className="h-9 w-full rounded-md bg-inverse text-sm font-medium text-fg-inverse transition-opacity hover:opacity-90"
          >
            Login
          </button>
          <button
            type="button"
            className="h-9 w-full rounded-md border border-border bg-canvas text-sm font-medium text-fg transition-colors hover:bg-subtle"
          >
            Login with Google
          </button>
        </CardFooter>
      </Card>
    </div>
  );
}
