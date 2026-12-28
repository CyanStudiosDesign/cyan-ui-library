import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SiteFooterLink {
  title: string;
  link: string;
}

export interface SiteSocialLinks {
  linkedIn?: string;
  x?: string;
  X?: string;
  instagram?: string;
}

export interface SiteFooterProps extends HTMLAttributes<HTMLElement> {
  logo?: ReactNode;
  featuredLinks?: SiteFooterLink[];
  secondaryLinks?: SiteFooterLink[];
  socialLinks?: SiteSocialLinks;
  legalLinks?: SiteFooterLink[];
  copyrightText?: string;
  linkComponent?: ElementType;
}

const defaultFeaturedLinks: SiteFooterLink[] = [
  { title: "Cyan UI Library", link: "/ui" },
  { title: "Harbour Backend", link: "/harbour" },
  { title: "TypeScript SDK", link: "/sdk" },
];

const defaultSecondaryLinks: SiteFooterLink[] = [
  { title: "Documentation", link: "/docs" },
  { title: "Components", link: "/ui/components" },
  { title: "UI Docs", link: "/ui/docs" },
  { title: "Harbour Docs", link: "/harbour/docs" },
  { title: "SDK Docs", link: "/sdk/docs" },
  { title: "Wishlist", link: "/ui/wishlist" },
];

const defaultLegalLinks: SiteFooterLink[] = [
  { title: "Privacy", link: "/privacy" },
  { title: "Terms", link: "/terms" },
  { title: "License", link: "/license" },
];

function CardCornerArrow() {
  return (
    <span className="flex shrink-0 items-center justify-center text-fg-muted opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] -rotate-45 group-hover:opacity-100 group-hover:-rotate-90 group-hover:text-fg">
      <svg
        viewBox="0 0 16 16"
        className="h-5 w-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M2.5 3.5H5.8L11.2 8.9V3.5H13.5V12.2C13.5 13.05 12.8 13.7 11.95 13.7C11.55 13.7 11.15 13.55 10.85 13.25L2.5 4.9V3.5Z" />
      </svg>
    </span>
  );
}

export function SiteFooter({
  logo,
  featuredLinks = defaultFeaturedLinks,
  secondaryLinks = defaultSecondaryLinks,
  socialLinks,
  legalLinks = defaultLegalLinks,
  copyrightText = `© ${new Date().getFullYear()} Cyan Studios. All rights reserved.`,
  linkComponent: LinkComponent = "a",
  className,
  ...props
}: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "w-full border-t border-border bg-canvas text-fg",
        className
      )}
      {...props}
    >
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-12 md:grid-cols-7 md:items-start md:px-10 md:py-16">
        {/* Column 1: Top-centered logo (2/7) */}
        <div className="flex items-start justify-center md:col-span-2 md:mt-3">
          {logo}
        </div>

        {/* Center Columns: Large interactive link stack (3/7) */}
        <div className="md:col-span-3">
          <div className="divide-y divide-border">
            {featuredLinks.map((item) => (
              <LinkComponent
                key={item.title}
                href={item.link}
                className="group flex items-center justify-between py-3.5 text-lg font-medium tracking-tight text-fg transition-colors sm:text-xl"
              >
                <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2.5">
                  {item.title}
                </span>
                <CardCornerArrow />
              </LinkComponent>
            ))}
          </div>
        </div>

        {/* Last Column: Standard vertical link column (2/7) */}
        <div className="flex flex-col md:col-span-2 md:pl-8">
          <p className="mb-4 text-xs text-fg-muted">Resources</p>
          <div className="flex flex-col gap-4 text-sm text-fg">
            {secondaryLinks.map((item) => (
              <LinkComponent
                key={item.title}
                href={item.link}
                className="cursor-pointer transition-colors hover:underline"
              >
                {item.title}
              </LinkComponent>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-border px-6 py-8 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <div className="flex flex-wrap items-center gap-6 text-sm text-fg-muted">
          <span>{copyrightText}</span>
        </div>

        {socialLinks ? (
          <div className="flex items-center gap-3">
            {socialLinks.linkedIn ? (
              <a
                href={socialLinks.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-subtle text-fg transition hover:bg-fg hover:text-canvas"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path
                    fill="currentColor"
                    d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"
                  />
                </svg>
              </a>
            ) : null}
            {socialLinks.X ?? socialLinks.x ? (
              <a
                href={(socialLinks.X ?? socialLinks.x) as string}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-subtle text-fg transition hover:bg-fg hover:text-canvas"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4">
                  <path
                    fill="currentColor"
                    d="M11.905 8.47 19.35 0h-1.764L11.12 7.353 5.956 0H0l7.809 11.12L0 20h1.764l6.827-7.766L14.044 20H20M2.4 1.302h2.71l12.476 17.46h-2.71"
                  />
                </svg>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </footer>
  );
}

export default SiteFooter;
