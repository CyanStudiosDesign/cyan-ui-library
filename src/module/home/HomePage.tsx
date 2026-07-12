"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";

import Badge from "@/components/ui/badge/Badge";
import { ThemeToggle } from "@/components/ui/theme/ThemeToggle";
import ComponentShowcase from "@/module/home/ComponentShowcase";
import ComponentTypes from "@/module/home/ComponentTypes";
import RotatingWords from "./RotatingWords";
import GetStarted from "./GetStarted";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/components" },
  { label: "Sandbox", href: "/dev/sandbox" },
  { label: "Preview", href: "/dev/preview" },
  { label: "Docs", href: "/dev/docs" },
];

const constellationLinks = [
  { name: "Skeleton", slug: "skeleton", type: "Loading", className: "node-1" },
  { name: "Spinner", slug: "spinner", type: "Motion", className: "node-2" },
  { name: "Switch", slug: "switch", type: "Control", className: "node-3" },
  { name: "Toast", slug: "toast", type: "Feedback", className: "node-4" },
  { name: "Badge", slug: "badge", type: "Status", className: "node-5" },
  { name: "Tooltip", slug: "tooltip", type: "Hint", className: "node-6" },
];

const componentStrip = [
  { name: "Command Menu", slug: "command-menu" },
  { name: "Tree View", slug: "tree-view" },
  { name: "Chart", slug: "chart" },
  { name: "Alert", slug: "alert" },
  { name: "Sidebar", slug: "sidebar" },
  { name: "Select", slug: "select" },
];

export default function HomePage() {
  const pageRef = useRef<HTMLElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const page = pageRef.current;
    if (!page) return;

    page.style.setProperty("--pointer-x", `${event.clientX}px`);
    page.style.setProperty("--pointer-y", `${event.clientY}px`);
  }

  return (
    <main ref={pageRef} className="home-page" onPointerMove={handlePointerMove}>
      <div className="home-frame">
        <header className="home-topbar">
          <Link className="home-logo" href="/">
            <span>CY</span>
            <strong>Cyan UI</strong>
          </Link>

          <nav className="home-pill-nav" aria-label="Homepage navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>

          <Link className="home-topbar-action" href="/docs/introduction">
            Introduction
          </Link>
        </header>

        <section className="home-hero">
          <div className="home-star-layer" aria-hidden="true" />
          <div className="home-cursor-shine" aria-hidden="true" />
          <div className="home-light-wash" aria-hidden="true" />

          <div className="home-node-lines" aria-hidden="true">
            <i className="line-left-top" />
            <i className="line-left-mid" />
            <i className="line-left-bottom" />
            <i className="line-right-top" />
            <i className="line-right-mid" />
            <i className="line-right-bottom" />
          </div>

          <div className="home-center-lines" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="home-constellation">
            <svg
              className="home-star-svg"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
            >
              <line x1="150" y1="120" x2="300" y2="260" />
              <line x1="300" y1="260" x2="180" y2="420" />
              <line x1="850" y1="130" x2="780" y2="280" />
            </svg>

            {constellationLinks.map((item) => (
              <Link
                key={item.slug}
                className={`home-star-node ${item.className}`}
                href={`/docs/component/${item.slug}`}
              >
                <span />
                <div className="node-content">
                  <strong>{item.name}</strong>
                  <small>{item.type}</small>
                </div>
              </Link>
            ))}
          </div>

          <div className="home-hero-copy">
            <Badge variant="success" severity="outline" size="sm">
              Internal UI Library
            </Badge>

            <h1>
              Build better
              <br />
              <RotatingWords />
            </h1>

            <p>
              Explore documented components, working previews and production
              patterns for consistent interfaces across Cyan Studios.
            </p>

            <div className="home-hero-actions">
              <Link className="home-primary-link" href="/dev/docs">
                Read documentation
              </Link>

              <Link className="home-secondary-link" href="/components">
                Discover components
              </Link>
            </div>
          </div>

          <div className="home-scroll-hint">
            <span>&darr;</span>
            Scroll down
          </div>
        </section>

        <footer className="home-component-strip">
          {componentStrip.map((item) => (
            <Link key={item.slug} href={`/docs/component/${item.slug}`}>
              <span>{item.name}</span>
              <small>Open component</small>
            </Link>
          ))}
        </footer>

        <GetStarted />

        <div className="home-inside-sections">
          <ComponentShowcase />
          <ComponentTypes />
        </div>
      </div>

      <style>{`
        /* Theme tokens */
        .home-page {
          --pointer-x: 50vw;
          --pointer-y: 50vh;
          --home-page-bg: color-mix(in srgb, var(--color-canvas) 88%, #dfe8e4 12%);
          --home-frame-bg: color-mix(in srgb, var(--color-surface) 94%, transparent);
          --home-hero-bg:
            radial-gradient(circle at 82% 18%, rgb(255 255 255 / 16%), transparent 20rem),
            radial-gradient(circle at 88% 58%, rgb(186 210 213 / 18%), transparent 18rem),
            radial-gradient(circle at 8% 92%, rgb(34 211 238 / 10%), transparent 20rem),
            linear-gradient(90deg, #050505 0%, #080808 52%, #202020 120%);
          --home-ink: #101312;
          --home-muted: rgb(16 19 18 / 62%);
          --home-soft: rgb(16 19 18 / 38%);
          --home-border: rgb(16 19 18 / 12%);
          --home-dot: rgb(34 211 238 / 90%);
--home-dot-soft: rgb(34 211 238 / 45%);
          --home-node-bg: rgb(255 255 255 / 72%);
          --home-node-border: rgb(16 19 18 / 12%);
          --home-pill-bg: rgb(255 255 255 / 76%);
          --home-pill-hover: rgb(16 19 18 / 7%);
          --home-line: rgb(16 19 18 / 22%);
          --home-line-soft: rgb(16 19 18 / 10%);
          --home-line-cyan: rgb(8 145 178 / 42%);
          --home-cursor-glow: rgb(255 255 255 / 38%);
          --home-cursor-cyan: rgb(8 145 178 / 18%);
          --home-shadow: rgb(15 23 42 / 13%);
          --hero-text: #f8fafc;
          --hero-muted: rgb(248 250 252 / 68%);
          --hero-soft: rgb(248 250 252 / 42%);
          --hero-border: rgb(255 255 255 / 12%);
          --hero-node-bg: rgb(255 255 255 / 10%);
          --hero-node-border: rgb(255 255 255 / 16%);
          --hero-button-bg: #f8fafc;
          --hero-button-text: #050505;

          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
          isolation: isolate;
          padding: clamp(0.75rem, 2.2vw, 2rem);
          color: var(--home-ink);
          background:
            radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgb(34 211 238 / 12%), transparent 20rem),
            var(--home-page-bg);
          font-family: var(--font-app), sans-serif;
        }

        .home-page::before,
        .home-page::after {
          position: absolute;
          inset: 0;
          content: "";
          pointer-events: none;
        }

        .home-page::before {
          z-index: 0;
          background-image:
            radial-gradient(circle, var(--home-dot) 0 1.7px, transparent 2.5px),
            radial-gradient(circle, var(--home-dot-soft) 0 1.2px, transparent 2px),
            linear-gradient(120deg, transparent 0 23%, var(--home-line-soft) 23% 23.18%, transparent 23.18% 100%),
            linear-gradient(32deg, transparent 0 62%, var(--home-line-soft) 62% 62.18%, transparent 62.18% 100%),
            linear-gradient(150deg, transparent 0 41%, color-mix(in srgb, var(--home-line-cyan) 55%, transparent) 41% 41.12%, transparent 41.12% 100%);
          background-position:
            0 0,
            22px 24px,
            0 0,
            120px 80px,
            220px 140px;
          background-size:
            44px 44px,
            76px 76px,
            260px 260px,
            340px 340px,
            520px 520px;
          opacity: 0.62;
        }

        .home-page::after {
          z-index: 1;
          background:
            radial-gradient(circle at var(--pointer-x) var(--pointer-y), var(--home-cursor-cyan), transparent 18rem),
            radial-gradient(circle at 8% 12%, rgb(34 211 238 / 7%), transparent 24rem),
            radial-gradient(circle at 92% 88%, color-mix(in srgb, var(--home-line-cyan) 22%, transparent), transparent 26rem);
          opacity: 0.9;
        }

        :where(.dark, [data-theme="dark"], [data-mode="dark"]) .home-page {
          --home-page-bg: #151714;
          --home-frame-bg: #030403;
          --home-hero-bg:
            radial-gradient(circle at 82% 18%, rgb(231 255 244 / 16%), transparent 20rem),
            radial-gradient(circle at 88% 58%, rgb(175 206 213 / 16%), transparent 18rem),
            radial-gradient(circle at 8% 92%, rgb(34 211 238 / 10%), transparent 20rem),
            linear-gradient(90deg, #020302 0%, #050605 52%, #202020 120%);
          --home-ink: #f8fafc;
          --home-muted: rgb(255 255 255 / 68%);
          --home-soft: rgb(255 255 255 / 42%);
          --home-border: rgb(255 255 255 / 9%);
          --home-dot: rgb(255 255 255 / 72%);
          --home-dot-soft: rgb(255 255 255 / 30%);
          --home-node-bg: rgb(255 255 255 / 8%);
          --home-node-border: rgb(255 255 255 / 14%);
          --home-pill-bg: rgb(255 255 255 / 6%);
          --home-pill-hover: rgb(255 255 255 / 10%);
          --home-line: rgb(255 255 255 / 24%);
          --home-line-soft: rgb(255 255 255 / 9%);
          --home-line-cyan: rgb(34 211 238 / 48%);
          --home-cursor-glow: rgb(255 255 255 / 22%);
          --home-cursor-cyan: rgb(34 211 238 / 16%);
          --home-shadow: rgb(0 0 0 / 46%);
          --hero-text: #f8fafc;
          --hero-muted: rgb(248 250 252 / 68%);
          --hero-soft: rgb(248 250 252 / 42%);
          --hero-border: rgb(255 255 255 / 12%);
          --hero-node-bg: rgb(255 255 255 / 9%);
          --hero-node-border: rgb(255 255 255 / 15%);
          --hero-button-bg: #f8fafc;
          --hero-button-text: #050505;
        }

        /* Page shell */
        .home-frame {
          position: relative;
          z-index: 2;
          max-width: 1520px;
          min-height: calc(100vh - clamp(1.5rem, 4.4vw, 4rem));
          margin: 0 auto;
          overflow: hidden;
          isolation: isolate;
          border: 1px solid var(--home-border);
          border-radius: clamp(1.5rem, 3vw, 2.6rem);
          background:
            linear-gradient(115deg, rgb(255 255 255 / 5%), transparent 30%),
            var(--home-frame-bg);
          box-shadow:
            0 36px 110px var(--home-shadow),
            inset 0 1px 0 rgb(255 255 255 / 8%);
        }

        .home-frame::before {
          position: absolute;
          inset: 0;
          z-index: 0;
          content: "";
          pointer-events: none;
          background-image:
            radial-gradient(circle, var(--home-dot) 0 1.7px, transparent 2.4px),
            radial-gradient(circle, var(--home-dot-soft) 0 1.25px, transparent 2px),
            linear-gradient(120deg, transparent 0 23%, var(--home-line-soft) 23% 23.2%, transparent 23.2% 100%),
            linear-gradient(30deg, transparent 0 61%, var(--home-line-soft) 61% 61.2%, transparent 61.2% 100%),
            linear-gradient(150deg, transparent 0 42%, color-mix(in srgb, var(--home-line-cyan) 50%, transparent) 42% 42.12%, transparent 42.12% 100%);
          background-position:
            0 0,
            19px 23px,
            0 0,
            90px 40px,
            180px 120px;
          background-size:
            44px 44px,
            70px 70px,
            260px 260px,
            320px 320px,
            460px 460px;
          opacity: 0.58;
        }

        .home-frame::after {
          position: absolute;
          inset: 0;
          z-index: 1;
          content: "";
          pointer-events: none;
          background:
            radial-gradient(
              170px circle at var(--pointer-x) var(--pointer-y),
              var(--home-cursor-glow),
              var(--home-cursor-cyan) 30%,
              transparent 68%
            ),
            linear-gradient(120deg, transparent 0 24%, var(--home-line-soft) 24% 24.35%, transparent 24.35% 100%),
            linear-gradient(42deg, transparent 0 58%, var(--home-line-soft) 58% 58.35%, transparent 58.35% 100%),
            radial-gradient(circle at 20% 46%, rgb(34 211 238 / 7%), transparent 22rem),
            radial-gradient(circle at 84% 78%, rgb(255 255 255 / 5%), transparent 24rem);
          background-size:
            auto,
            300px 300px,
            380px 380px,
            auto,
            auto;
          mix-blend-mode: normal;
        }

        :where(html.dark, body.dark, .dark, .theme-dark, [data-theme="dark"], [data-mode="dark"]) .home-frame::after {
          mix-blend-mode: screen;
        }

        :where(html.light, body.light, .light, .theme-light, [data-theme="light"], [data-mode="light"]) .home-frame::after {
          mix-blend-mode: multiply;
          opacity: 0.78;
        }

        .home-hero::before,
        .home-hero::after {
          position: absolute;
          inset: 0;
          content: "";
          pointer-events: none;
        }

        .home-hero::before {
          z-index: 1;
          background:
            linear-gradient(115deg, transparent 0 22%, var(--home-line-soft) 22% 22.2%, transparent 22.2% 100%),
            linear-gradient(38deg, transparent 0 62%, var(--home-line-soft) 62% 62.2%, transparent 62.2% 100%);
          background-size: 260px 260px, 340px 340px;
        }

       .home-hero::after {
  z-index: 2;
  background:
    linear-gradient(
      to right,
      transparent 0 14%,
      var(--home-line) 14% 14.08%,
      transparent 14.08% 86%,
      var(--home-line) 86% 86.08%,
      transparent 86.08%
    ),
    linear-gradient(
      to bottom,
      transparent 0 33%,
      var(--home-line-soft) 33% 33.08%,
      transparent 33.08% 68%,
      var(--home-line-soft) 68% 68.08%,
      transparent 68.08%
    );

  opacity: 0.72;
  mask-image: radial-gradient(
    circle at center,
    black 0 28rem,
    transparent 48rem
  );
}

        .home-topbar,
        .home-hero,
        .home-component-strip,
        .home-inside-sections {
          position: relative;
          z-index: 3;
        }

        /* Top navigation */
        .home-topbar {
          display: grid;
          min-height: 5.2rem;
          padding: 0 clamp(1.2rem, 3vw, 2.5rem);
          align-items: center;
          grid-template-columns: 1fr auto 1fr;
        }

        .home-logo,
        .home-pill-nav,
        .home-topbar-action {
          display: inline-flex;
          align-items: center;
        }

        .home-logo {
          gap: 0.8rem;
          color: var(--home-ink);
          font-size: 0.95rem;
          font-weight: 560;
        }

       .home-logo span {
  display: grid;
  width: 2.45rem;
  height: 2.45rem;
  place-items: center;
  border-radius: 50%;

  color: #fff;
  background: #000;

  font-size: 0.72rem;
  font-weight: 650;
}

        .home-pill-nav {
          min-height: 2.75rem;
          padding: 0.35rem;
          gap: 0.2rem;
          border: 1px solid var(--home-border);
          border-radius: 999px;
          background: var(--home-pill-bg);
          box-shadow:
            inset 0 1px 0 rgb(255 255 255 / 10%),
            0 18px 46px rgb(0 0 0 / 12%);
        }

        .home-pill-nav a {
          display: inline-flex;
          min-height: 2rem;
          padding: 0 0.9rem;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          color: var(--home-muted);
          font-size: 0.82rem;
          transition: 160ms ease;
        }

        .home-pill-nav a:hover {
          color: var(--home-ink);
          background: var(--home-pill-hover);
        }

        .home-pill-nav button {
          margin-left: 0.25rem;
        }

        .home-topbar-action {
          justify-self: end;
          color: var(--home-muted);
          font-size: 0.85rem;
          transition: color 160ms ease;
        }

        .home-topbar-action:hover {
          color: var(--home-ink);
        }

        /* Hero card */
        .home-hero {
          min-height: clamp(650px, 74vw, 820px);
          overflow: hidden;
          isolation: isolate;
          margin: 0 clamp(0.75rem, 2vw, 2rem);
          color: var(--hero-text);
          border: 1px solid var(--hero-border);
          border-radius: clamp(1.3rem, 2.5vw, 2rem);
          background: var(--home-hero-bg);
        }

        .home-star-layer {
          position: absolute;
          inset: 0;
          opacity: 0.72;
          background-image:
            radial-gradient(circle, var(--home-dot) 0 1.7px, transparent 2.4px),
            radial-gradient(circle, var(--home-dot-soft) 0 1.25px, transparent 2px);
          background-position:
            0 0,
            23px 27px;
          background-size:
            46px 46px,
            82px 82px;
          mask-image: radial-gradient(circle at center, black, transparent 76%);
          pointer-events: none;
        }

       

        .home-light-wash {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(to right, transparent, color-mix(in srgb, var(--home-ink) 7%, transparent) 48%, transparent 58%),
            radial-gradient(circle at 54% 48%, color-mix(in srgb, var(--home-ink) 12%, transparent), transparent 6rem);
        }

        .home-node-lines {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
        }

        .home-node-lines i {
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(34vw, 430px);
          height: 1px;
          background: linear-gradient(to right, transparent, rgb(34 211 238 / 34%), var(--home-line), transparent);
          transform-origin: left center;
          opacity: 0.72;
        }

        .line-left-top { transform: rotate(212deg); }
        .line-left-mid { transform: rotate(180deg); }
        .line-left-bottom { transform: rotate(148deg); }
        .line-right-top { transform: rotate(-32deg); }
        .line-right-mid { transform: rotate(0deg); }
        .line-right-bottom { transform: rotate(32deg); }

        .home-center-lines {
          position: absolute;
          inset: auto 0 0;
          display: flex;
          height: 56%;
          justify-content: center;
          gap: clamp(1.1rem, 2vw, 2rem);
          opacity: 0.58;
          pointer-events: none;
        }

        .home-center-lines i {
          width: 1px;
          background: linear-gradient(to bottom, transparent, var(--home-line), transparent);
        }

        .home-center-lines i:nth-child(2),
        .home-center-lines i:nth-child(3) {
          background: linear-gradient(to bottom, transparent, var(--home-line-cyan), transparent);
        }

        .home-hero-copy {
          position: absolute;
          inset: 0;
          z-index: 5;
          display: flex;
          max-width: 860px;
          margin: auto;
          padding: 0 1.5rem;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          text-align: center;
        }

        .home-hero-copy h1 {
          max-width: 1040px;
          margin-top: 1.35rem;
          color: var(--hero-text);
          font-size: clamp(3.2rem, 6vw, 6.3rem);
          font-weight: 500;
          line-height: 0.96;
          letter-spacing: -0.06em;
        }

        .home-hero-copy h1 span {
          color: color-mix(in srgb, var(--hero-text) 68%, transparent);
        }

        .rotating-word {
          display: inline-block;
          min-height: 1.05em;
          color: var(--hero-text);
        }

        .home-hero-copy p {
          max-width: 720px;
          margin-top: 1.15rem;
          color: var(--hero-muted);
          font-size: clamp(0.95rem, 1.3vw, 1.12rem);
          line-height: 1.75;
        }

        .home-hero-actions {
          display: flex;
          margin-top: 2.35rem;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
        }

        .home-primary-link,
        .home-secondary-link {
          display: inline-flex;
          min-height: 3rem;
          padding: 0 1.3rem;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 560;
          transition:
            transform 160ms ease,
            background 160ms ease,
            border-color 160ms ease;
        }

        .home-primary-link {
          color: var(--hero-button-text);
          background: var(--hero-button-bg);
        }

        .home-secondary-link {
          border: 1px solid var(--hero-border);
          color: var(--hero-text);
          background: rgb(255 255 255 / 9%);
        }

        .home-primary-link:hover,
        .home-secondary-link:hover {
          transform: translateY(-2px);
        }

        .home-constellation {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
        }

        .home-star-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0.36;
          overflow: visible;
          pointer-events: none;
        }

        .home-star-svg line {
          stroke: rgb(34 211 238 / 46%);
          stroke-width: 0.7;
          vector-effect: non-scaling-stroke;
        }

       .home-star-node {
  position: absolute;
  display: grid;
  width: max-content;
  min-width: 0;
  align-items: center;
  color: var(--hero-text);
  grid-template-columns: 2.2rem max-content;
  column-gap: 0.45rem;
  pointer-events: auto;
          transition:
            opacity 160ms ease,
            transform 160ms ease,
            filter 160ms ease;
        }

        .home-star-node:hover {
          filter: drop-shadow(0 0 14px rgb(34 211 238 / 45%));
          transform: translateY(-3px);
        }

  .home-star-node span {
  width: 2.2rem;
  height: 2.2rem;
  border: 1px solid var(--hero-node-border);
  border-radius: 50%;
  background:
    radial-gradient(circle at 35% 35%, rgb(255 255 255 / 42%), transparent 35%),
    var(--hero-node-bg);
  box-shadow: 0 0 0 4px rgb(34 211 238 / 4%);
}
  .node-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.1rem;
}

/* right-side labels should sit close to their balls too */
.node-4,
.node-5,
.node-6 {
  grid-template-columns: max-content 2.2rem;
  text-align: right;
}

.node-4 span,
.node-5 span,
.node-6 span {
  grid-column: 2;
  grid-row: 1;
}

.node-4 .node-content,
.node-5 .node-content,
.node-6 .node-content {
  grid-column: 1;
  grid-row: 1;
}

        .node-content {
          display: flex;
          min-width: 0;
          flex-direction: column;
          justify-content: center;
        }

        .home-star-node strong {
          align-self: end;
          font-size: 0.86rem;
          font-weight: 520;
        }

        .home-star-node small {
          color: var(--hero-muted);
          font-size: 0.68rem;
        }

        .node-1 { top: 18%; left: 7%; }
        .node-2 { top: 41%; left: 3%; }
        .node-3 { bottom: 21%; left: 8%; }
        .node-4 { top: 17%; right: 8%; }
        .node-5 { top: 39%; right: 4%; }
        .node-6 { bottom: 21%; right: 9%; }

        .home-scroll-hint {
          position: absolute;
          bottom: 2rem;
          left: 2rem;
          z-index: 6;
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          color: var(--home-muted);
          font-size: 0.82rem;
        }

        .home-scroll-hint span {
          display: grid;
          width: 2rem;
          height: 2rem;
          place-items: center;
          border-radius: 50%;
          color: var(--color-fg-inverse, white);
          background: var(--color-inverse, #111);
        }

        .home-component-strip {
          display: grid;
          padding: 2rem clamp(1.25rem, 6vw, 10rem) 2.35rem;
          gap: 1rem;
          grid-template-columns: repeat(6, 1fr);
        }

        .home-component-strip a {
          display: flex;
          min-height: 3.3rem;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          border: 1px solid var(--home-border);
          border-radius: 1rem;
          color: var(--home-muted);
          background: color-mix(in srgb, var(--home-frame-bg) 84%, transparent);
          transition: 160ms ease;
        }

        .home-component-strip a:hover {
          color: var(--home-ink);
          border-color: rgb(34 211 238 / 42%);
          background: color-mix(in srgb, var(--home-frame-bg) 70%, rgb(34 211 238 / 10%));
          transform: translateY(-2px);
        }

        .home-component-strip span {
          font-size: 0.85rem;
          font-weight: 540;
        }

        .home-component-strip small {
          margin-top: 0.15rem;
          color: var(--home-soft);
          font-size: 0.65rem;
        }

        /* Lower page sections */
        .home-inside-sections {
          position: relative;
          overflow: hidden;
          background: transparent;
        }

        .home-inside-sections::before {
          position: absolute;
          inset: 0;
          z-index: 0;
          content: "";
          pointer-events: none;
          background:
            radial-gradient(circle at 16% 34%, rgb(34 211 238 / 5%), transparent 24rem),
            radial-gradient(circle at 88% 72%, rgb(255 255 255 / 5%), transparent 26rem);
        }

        .home-inside-sections > * {
          position: relative;
          z-index: 1;
        }

        .home-section {
          position: relative;
          z-index: 2;
          max-width: 1280px;
          margin: auto;
          padding: 8rem 2rem;
        }

        .home-section-heading {
          display: grid;
          margin-bottom: 3.5rem;
          align-items: end;
          gap: 3rem;
          grid-template-columns: 1fr 420px;
        }

        .home-section-heading h2 {
          margin-top: 1rem;
          font-size: clamp(3rem, 6vw, 5rem);
          line-height: 0.95;
          letter-spacing: -0.04em;
          font-weight: 550;
        }

        .home-section-heading h2 span {
          display: block;
          color: transparent;
          background: linear-gradient(100deg, #0891b2, #4f46e5, #a21caf);
          background-clip: text;
          -webkit-background-clip: text;
        }

        .home-section-heading > p {
          color: var(--color-fg-muted);
          line-height: 1.8;
        }

        .home-lab {
          overflow: hidden;
          border: 1px solid var(--color-border);
          border-radius: 2rem;
          background: color-mix(in srgb, var(--color-surface) 94%, transparent);
          box-shadow: 0 30px 80px rgb(15 23 42 / 8%);
        }

        .home-lab-toolbar {
          display: grid;
          min-height: 4.4rem;
          padding: 0 1.4rem;
          align-items: center;
          grid-template-columns: 1fr auto 1fr;
          border-bottom: 1px solid var(--color-border);
        }

        .home-lab-dots,
        .home-lab-title,
        .home-profile,
        .home-preview-label,
        .home-sidebar-footer,
        .home-chart-heading,
        .home-chart-heading div,
        .home-command-trigger,
        .home-status-card,
        .home-status-card > div,
        .home-marquee-row,
        .home-marquee-row a,
        .home-category-links a {
          display: flex;
          align-items: center;
        }

        .home-lab-dots {
          gap: 0.45rem;
        }

        .home-lab-dots i {
          width: 0.65rem;
          height: 0.65rem;
          border-radius: 50%;
          background: var(--color-border-strong);
        }

        .home-lab-dots i:nth-child(1) { background: #d946ef; }
        .home-lab-dots i:nth-child(2) { background: #6366f1; }
        .home-lab-dots i:nth-child(3) { background: #22d3ee; }

        .home-lab-title {
          gap: 0.55rem;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .home-profile {
          justify-content: flex-end;
          gap: 0.75rem;
        }

        .home-profile > div:last-child {
          width: 2.3rem;
          height: 2.3rem;
        }

        .home-lab-body {
          display: grid;
          min-height: 520px;
          grid-template-columns: 250px minmax(0, 1fr) 290px;
        }

        .home-lab-sidebar,
        .home-lab-actions {
          padding: 1.25rem;
          background: color-mix(in srgb, var(--color-subtle) 55%, transparent);
        }

        .home-lab-sidebar {
          border-right: 1px solid var(--color-border);
        }

        .home-lab-actions {
          display: flex;
          border-left: 1px solid var(--color-border);
          flex-direction: column;
          gap: 1rem;
        }

        .home-preview-label {
          margin-bottom: 1rem;
          justify-content: space-between;
          color: var(--color-fg-muted);
          font-size: 0.62rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .home-preview-label a {
          color: var(--color-info);
          text-transform: none;
          letter-spacing: 0;
        }

        .home-sidebar-footer {
          margin-top: 2rem;
          padding: 0.8rem;
          gap: 0.6rem;
          border-top: 1px solid var(--color-border);
          color: var(--color-fg-muted);
          font-size: 0.8rem;
        }

        .home-lab-main {
          display: flex;
          padding: 2rem;
          flex-direction: column;
          justify-content: center;
        }

        .home-chart-heading {
          margin-bottom: 1.5rem;
          justify-content: space-between;
        }

        .home-chart-heading div {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.35rem;
        }

        .home-chart-heading span {
          color: var(--color-fg-muted);
          font-size: 0.75rem;
        }

        .home-chart-heading strong {
          font-size: 1.25rem;
          font-weight: 500;
        }

        .home-command-trigger {
          width: 100%;
          gap: 0.65rem;
          text-align: left;
        }

        .home-command-trigger kbd {
          margin-left: auto;
          color: var(--color-fg-subtle);
          font-size: 0.62rem;
        }

        .home-status-card {
          padding: 1rem;
          gap: 0.8rem;
          border: 1px solid var(--color-border);
          border-radius: 1rem;
          background: var(--color-canvas);
        }

        .home-status-card > div {
          flex: 1;
          justify-content: space-between;
          font-size: 0.8rem;
        }

        .home-restore-alert {
          min-height: 2.8rem;
          border: 1px solid var(--color-border);
          border-radius: 0.8rem;
          color: var(--color-fg);
          background: var(--color-canvas);
          font-size: 0.8rem;
        }

        .home-lab-marquee {
          position: relative;
          overflow: hidden;
          padding: 1rem 0;
          border-top: 1px solid var(--color-border);
        }

        .home-marquee-row {
          padding-right: 1.5rem;
          gap: 1.5rem;
        }

        .home-marquee-row a {
          flex: none;
          gap: 0.65rem;
          color: var(--color-fg-muted);
          font-size: 0.78rem;
          font-weight: 500;
          white-space: nowrap;
        }

        .home-marquee-row a span {
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 50%;
          background: linear-gradient(135deg, #0891b2, #4f46e5, #a21caf);
        }

        .home-category-list {
          border-top: 1px solid var(--color-border);
        }

        .home-category {
          display: grid;
          padding: 2.5rem 0;
          align-items: start;
          gap: 2rem;
          grid-template-columns: 72px 230px 1fr;
          border-bottom: 1px solid var(--color-border);
        }

        .home-category-number {
          color: var(--color-info);
          font-size: 0.75rem;
          font-weight: 500;
        }

        .home-category-copy h3 {
          font-size: 1.4rem;
          font-weight: 600;
        }

        .home-category-copy p {
          margin-top: 0.6rem;
          color: var(--color-fg-muted);
          font-size: 0.85rem;
          line-height: 1.6;
        }

        .home-category-links {
          display: grid;
          gap: 0.7rem;
          grid-template-columns: repeat(3, 1fr);
        }

        .home-category-links a {
          min-height: 3.4rem;
          padding: 0 0.9rem;
          gap: 0.7rem;
          border: 1px solid var(--color-border);
          border-radius: 0.9rem;
          background: color-mix(in srgb, var(--color-surface) 92%, transparent);
          font-size: 0.8rem;
          font-weight: 500;
          transition: 180ms ease;
        }

        .home-category-links a:hover {
          border-color: var(--color-info);
          transform: translateX(4px);
        }

        .home-category-links a span {
          color: var(--color-info);
          font-size: 0.58rem;
          font-weight: 600;
        }

        .home-view-reveal {
          animation: homeViewReveal linear both;
          animation-timeline: view();
          animation-range: entry 0% cover 24%;
        }

        @keyframes homeViewReveal {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1120px) {
          .home-topbar {
            grid-template-columns: 1fr;
            gap: 1rem;
            padding-top: 1.25rem;
            padding-bottom: 1.25rem;
            justify-items: center;
          }

          .home-topbar-action {
            display: none;
          }

          .home-star-node {
            display: none;
          }

          .home-component-strip {
            grid-template-columns: repeat(3, 1fr);
          }

          .home-lab-body {
            grid-template-columns: 220px 1fr;
          }

          .home-lab-actions {
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            border-top: 1px solid var(--color-border);
            border-left: 0;
          }

          .home-lab-actions .home-preview-label {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 800px) {
          .home-pill-nav {
            max-width: calc(100vw - 2rem);
            overflow-x: auto;
            justify-content: flex-start;
          }

          .home-section-heading,
          .home-category {
            grid-template-columns: 1fr;
          }

          .home-lab-body {
            grid-template-columns: 1fr;
          }

          .home-lab-sidebar {
            border-right: 0;
            border-bottom: 1px solid var(--color-border);
          }

          .home-lab-actions {
            display: flex;
          }

          .home-category-links {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .home-page {
            padding: 0;
          }

          .home-frame {
            min-height: 100vh;
            border-right: 0;
            border-left: 0;
            border-radius: 0;
          }

          .home-hero {
            margin: 0;
            border-right: 0;
            border-left: 0;
            border-radius: 0;
          }

          .home-hero-copy h1 {
            font-size: 3.45rem;
          }

          .home-component-strip {
            grid-template-columns: repeat(2, 1fr);
          }

          .home-scroll-hint {
            left: 1.25rem;
          }

          .home-section {
            padding: 6rem 1.25rem;
          }

          .home-section-heading h2 {
            font-size: 3.4rem;
          }

          .home-lab-toolbar {
            grid-template-columns: 1fr auto;
          }

          .home-lab-title,
          .home-profile > span {
            display: none;
          }

          .home-lab-main {
            padding: 1.25rem;
          }

          .home-category-links {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .home-view-reveal {
            animation: none;
          }

          .home-primary-link:hover,
          .home-secondary-link:hover,
          .home-component-strip a:hover,
          .home-star-node:hover,
          .home-category-links a:hover {
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}
