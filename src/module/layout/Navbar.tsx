"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import GooeyNav from "@/module/react-bits/gooey-nav";

function CyanMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-8 w-8 shrink-0"
      fill="none"
    >
      <path
        d="M3 3h9v7H8v4H3V3Zm17 0h9v11h-5v4h-9v-7h5V3ZM3 22h5v-4h9v7h-5v4H3v-7Zm17 0h4v-4h5v11h-9v-7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const navigation = [
  { label: "Documentation", href: "/docs/introduction" },
  { label: "Components", href: "/components" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const activeNavIndex = pathname.startsWith("/components")
    ? 1
    : pathname.startsWith("/docs")
    ? 0
    : -1;

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 12);

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-20 border-b text-white transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? "border-white/[0.06] bg-[#07090b]/95 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-transparent bg-transparent backdrop-blur-none"
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center px-5 sm:px-8 lg:px-12 xl:px-16">
        <Link
          href="/"
          aria-label="Cyan UI home"
          className="flex shrink-0 items-center gap-2 text-white transition-opacity hover:opacity-80"
        >
          <CyanMark />
          <span className="text-[21px] font-bold tracking-[-0.04em]">
            Cyan UI
          </span>
        </Link>

        <div className="hidden lg:ml-12 lg:block xl:ml-20">
          <GooeyNav
            key={pathname}
            items={navigation}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={activeNavIndex}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>

        <a
          href="https://github.com/CyanStudiosDesign/Npx_Cyan_Packages"
          className="ml-auto hidden items-center gap-2 text-[15px] text-white/80 transition-colors hover:text-white lg:inline-flex"
        >
          <GithubIcon />
          <span>Star Us</span>
        </a>

        <div className="ml-auto lg:hidden">
          <details className="group relative">
            <summary
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:bg-white/[0.06] [&::-webkit-details-marker]:hidden"
            >
              <MenuIcon />
            </summary>

            <div className="absolute right-0 top-14 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f12]/98 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="my-2 h-px bg-white/10" />
                <a
                  href="https://github.com"
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <GithubIcon />
                  Star Us
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
