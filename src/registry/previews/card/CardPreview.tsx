"use client";

import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";

export function CardDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Card size="md" variant="default">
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
              <label className="text-xs font-medium text-fg" htmlFor="card-email">
                Email
              </label>
              <input
                id="card-email"
                type="email"
                placeholder="m@example.com"
                className="h-9 w-full rounded-md border border-border bg-canvas px-3 text-sm text-fg placeholder:text-fg-subtle outline-none focus:border-border-strong"
              />
            </div>
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-fg" htmlFor="card-pass">
                  Password
                </label>
                <span className="text-xs text-fg-muted hover:underline cursor-pointer">
                  Forgot?
                </span>
              </div>
              <input
                id="card-pass"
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

export function CardFluidPreview() {
  return (
    <div className="w-full max-w-sm mx-auto rounded-2xl bg-linear-to-tr from-indigo-500/25 via-sky-500/20 to-emerald-500/25 p-6">
      <Card fluid variant="glass" size="md">
        <CardHeader>
          <CardTitle>Fluid Glass</CardTitle>
          <CardDescription>
            Optical refraction with live pointer light.
          </CardDescription>
          <CardAction>Pro</CardAction>
        </CardHeader>
        <CardContent className="text-sm text-fg-muted">
          Move your pointer across the surface to see the optical rim and cursor light.
        </CardContent>
        <CardFooter>
          <button
            type="button"
            className="h-9 w-full rounded-md bg-inverse text-sm font-medium text-fg-inverse transition-opacity hover:opacity-90"
          >
            Explore
          </button>
        </CardFooter>
      </Card>
    </div>
  );
}

export function CardInteractivePreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Card size="sm" isPressable hoverEffect="lift">
        <CardHeader>
          <CardTitle>Interactive Frame</CardTitle>
          <CardDescription>Click or tap to interact.</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-fg-muted">
          Subtle elevation lift on hover with tactile press compression.
        </CardContent>
      </Card>
    </div>
  );
}
