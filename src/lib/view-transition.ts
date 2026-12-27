"use client";

import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

let pendingResolve: (() => void) | null = null;
let fallbackTimer: number | null = null;

const SCROLL_KEY = "ui-components-scroll";
const SLUG_KEY = "ui-components-slug";
const RETURN_URL_KEY = "ui-components-return-url";

export function saveComponentsScrollState(slug: string) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    window.sessionStorage.setItem(SLUG_KEY, slug);
    window.sessionStorage.setItem(
      RETURN_URL_KEY,
      `${window.location.pathname}${window.location.search}`,
    );
  } catch {
    // Ignore storage errors
  }
}

export function consumeComponentsReturnUrl(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const url = window.sessionStorage.getItem(RETURN_URL_KEY);
    window.sessionStorage.removeItem(RETURN_URL_KEY);
    if (url && url.startsWith("/ui/components")) {
      return url;
    }
    return null;
  } catch {
    return null;
  }
}

export function consumeComponentsScrollState(): {
  scrollY: number | null;
  slug: string | null;
} {
  if (typeof window === "undefined") return { scrollY: null, slug: null };
  try {
    const rawScroll = window.sessionStorage.getItem(SCROLL_KEY);
    const slug = window.sessionStorage.getItem(SLUG_KEY);
    window.sessionStorage.removeItem(SCROLL_KEY);
    window.sessionStorage.removeItem(SLUG_KEY);
    const scrollY = rawScroll !== null ? Number(rawScroll) : null;
    return {
      scrollY: scrollY !== null && Number.isFinite(scrollY) ? scrollY : null,
      slug,
    };
  } catch {
    return { scrollY: null, slug: null };
  }
}

export function completeViewTransition() {
  if (fallbackTimer !== null) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  if (pendingResolve) {
    const resolve = pendingResolve;
    pendingResolve = null;
    resolve();
  }
}

export function navigateWithViewTransition(
  router: AppRouterInstance,
  href: string,
  options?: { scroll?: boolean },
) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => Promise<void> | void) => unknown;
  };

  if (typeof doc.startViewTransition !== "function") {
    router.push(href, options);
    return;
  }

  completeViewTransition();

  doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        pendingResolve = resolve;
        router.push(href, options);
        fallbackTimer = window.setTimeout(() => {
          completeViewTransition();
        }, 450);
      }),
  );
}
