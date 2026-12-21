"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import styles from "./OnThisPage.module.css";

export type PageSection = { id: string; title: string };

export type OnThisPageProps = {
  sections: readonly PageSection[];
  title?: string;
  scrollRootId?: string;
  offset?: number;
  showNumbers?: boolean;
  lineWidth?: number;
  updateHash?: boolean;
  className?: string;
};

function findScrollRoot(target: HTMLElement | null) {
  for (let parent = target?.parentElement; parent; parent = parent.parentElement) {
    if (parent === document.body || parent === document.documentElement) break;
    if (/^(auto|scroll)$/.test(getComputedStyle(parent).overflowY)) return parent;
  }
  return null;
}

export function OnThisPage({
  sections,
  title = "On this page",
  scrollRootId,
  offset = 88,
  showNumbers = true,
  lineWidth = 32,
  updateHash = true,
  className,
}: OnThisPageProps) {
  const [active, setActive] = useState<string | undefined>(sections[0]?.id);
  const [progress, setProgress] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const activeIndex = Math.max(0, sections.findIndex(({ id }) => id === active));

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const first = sections[0] && document.getElementById(sections[0].id);
      const root = scrollRootId ? document.getElementById(scrollRootId) : findScrollRoot(first ?? null);
      const boundary = (root?.getBoundingClientRect().top ?? 0) + offset + 1;
      const entries = sections.flatMap(({ id }, index) => {
        const element = document.getElementById(id);
        return element ? [{ id, index, top: element.getBoundingClientRect().top }] : [];
      });
      let current = entries[0];
      for (const entry of entries) {
        if (entry.top <= boundary) current = entry;
      }

      const scroller = root ?? document.scrollingElement;
      if (scroller && scroller.scrollTop > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) {
        current = entries.at(-1) ?? current;
      }
      const next = current && entries.find(({ index }) => index > current.index);
      const fraction = current && next
        ? Math.max(0, Math.min(1, (boundary - current.top) / Math.max(1, next.top - current.top)))
        : 0;
      setActive(current?.id);
      setProgress(current ? current.index + fraction * ((next?.index ?? current.index) - current.index) : 0);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    const root = scrollRootId ? document.getElementById(scrollRootId) : null;
    const scrollTarget = root ?? document;
    scrollTarget.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const mutation = new MutationObserver(schedule);
    mutation.observe(root ?? document.body, { childList: true, subtree: true });
    return () => {
      scrollTarget.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      mutation.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [offset, scrollRootId, sections]);

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    const root = scrollRootId ? document.getElementById(scrollRootId) : findScrollRoot(target);
    if (root) {
      const top = target.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - offset;
      root.scrollTo({ top, behavior });
    } else {
      target.scrollIntoView({ block: "start", behavior });
    }
    if (updateHash) {
      const url = new URL(window.location.href);
      url.hash = id;
      window.history.replaceState(null, "", url);
    }
  }

  return (
    <nav
      aria-label={title}
      className={className ? `${styles.nav} ${className}` : styles.nav}
      style={{ "--toc-width": `${Math.max(4, lineWidth)}px` } as CSSProperties}
      onPointerLeave={() => setHovered(null)}
    >
      <p className={styles.title}>{title}</p>
      <ol className={styles.list}>
        {sections.map(({ id, title: label }, index) => {
          const wave = Math.exp(-((index - progress) ** 2) / 1.6) * 0.58;
          const hoverWave = hovered === null ? 0 : Math.exp(-((index - hovered) ** 2) / 1.9) * 0.82;
          const strength = index === activeIndex ? 1 : Math.max(wave, hoverWave);
          return (
            <li key={id}>
              <a
                href={`#${encodeURIComponent(id)}`}
                aria-current={index === activeIndex ? "location" : undefined}
                onClick={(event) => navigate(event, id)}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setHovered(index);
                }}
                className={styles.link}
                style={{ "--toc-weight": strength.toFixed(4) } as CSSProperties}
              >
                <span className={styles.tick} aria-hidden="true" />
                <span className={styles.content}>
                  {showNumbers && <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
                  <span>{label}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
