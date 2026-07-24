import type { ElementType, HTMLAttributes, ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/cn";

export interface FooterLink {
  title: string;
  link: string;
}

export interface FooterColumn {
  heading: string;
  items: FooterLink[];
}

export interface StudioCardProps {
  name: string;
  description: string;
  link: string;
}

export type FooterStudioCard = StudioCardProps;

export interface SocialLinks {
  linkedIn?: string;
  x?: string;
  X?: string;
  instagram?: string;
}

export type FooterSocialLinks = SocialLinks;

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  logo?: ReactNode;
  logoSrc?: string;
  logoAlt?: string;
  footerData?: FooterColumn[];
  columns?: FooterColumn[];
  studioCard?: StudioCardProps;
  iconsLink?: SocialLinks;
  socialLinks?: SocialLinks;
  legalLinks?: FooterLink[];
  copyrightText?: string;
  inverse?: boolean;
  inverted?: boolean;
  fontClassName?: string;
  headingFontClassName?: string;
  linkComponent?: ElementType;
}

const defaultFooterData: FooterColumn[] = [
  {
    heading: "Product",
    items: [
      { title: "Components", link: "/components" },
      { title: "Docs", link: "/docs/introduction" },
      { title: "CLI", link: "/docs/cli" },
    ],
  },
  {
    heading: "Resources",
    items: [
      { title: "Installation", link: "/docs/installation" },
      { title: "Theming", link: "/docs/theming" },
      { title: "Blocks", link: "/docs/component/terminal-code" },
    ],
  },
  {
    heading: "Library",
    items: [
      { title: "Text Animations", link: "/docs/text/split-text" },
      { title: "UI Components", link: "/docs/component/button" },
      { title: "Examples", link: "/components" },
    ],
  },
];

const defaultStudioCard: StudioCardProps = {
  name: "Cyan UI",
  description: "Reusable components",
  link: "/",
};

const defaultLegalLinks: FooterLink[] = [
  { title: "Privacy", link: "/privacy" },
  { title: "Terms", link: "/terms" },
  { title: "License", link: "/license" },
];

const defaultSocialLinks: SocialLinks = {
  linkedIn: "https://linkedin.com",
  X: "https://x.com",
  instagram: "https://instagram.com",
};

export const Footer = ({
  logo,
  logoSrc,
  logoAlt = "Logo",
  footerData,
  columns,
  studioCard = defaultStudioCard,
  iconsLink,
  socialLinks,
  legalLinks = defaultLegalLinks,
  copyrightText = `© ${new Date().getFullYear()} Cyan UI. All rights reserved.`,
  inverse,
  inverted,
  fontClassName,
  headingFontClassName,
  linkComponent: LinkComponent = "a",
  className,
  ...props
}: FooterProps) => {
  const resolvedFooterData = footerData ?? columns ?? defaultFooterData;
  const resolvedIconsLink = iconsLink ?? socialLinks ?? defaultSocialLinks;
  const colors = getFooterColors(inverse ?? inverted ?? false);

  return (
    <footer
      className={cn(
        "w-full min-h-[calc(100vh-30rem)]",
        colors.root,
        fontClassName,
        className
      )}
      {...props}
    >
      <section className="flex flex-col md:flex-row justify-between px-4 py-16">
        <div className={cn("flex md:block justify-center", colors.text)}>
          {logo ??
            (logoSrc ? (
              <>
                {/* Native image keeps the block compatible with any React framework. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logoSrc} alt={logoAlt} className="w-64" />
              </>
            ) : (
              <span className="text-lg font-semibold text-center mt-4 text-nowrap tracking-tight">
                Logo
              </span>
            ))}
        </div>

        <Accordion
          type="single"
          className="flex flex-col px-8 md:hidden w-full"
        >
          {resolvedFooterData.map((column) => (
            <AccordionItem
              key={column.heading}
              value={column.heading}
              className={cn("border-b", colors.border)}
            >
              <AccordionTrigger
                className={cn(
                  "w-full flex justify-between items-center py-5 text-lg",
                  colors.text
                )}
              >
                <span>{column.heading}</span>
              </AccordionTrigger>
              <AccordionContent>
                <div className={cn("flex flex-col gap-4 pb-5", colors.text)}>
                  {column.items.map((item) => (
                    <LinkComponent
                      key={item.title}
                      href={item.link}
                      className="hover:underline cursor-pointer"
                    >
                      {item.title}
                    </LinkComponent>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="lg:columns-3 md:columns-2 hidden md:block gap-16 w-[60%]">
          {resolvedFooterData.map((column) => (
            <div
              key={column.heading}
              className="flex flex-col break-inside-avoid"
            >
              <p className={cn("text-xs mb-4 mt-8", colors.muted)}>
                {column.heading}
              </p>
              <div className={cn("flex flex-col gap-5 text-md", colors.text)}>
                {column.items.map((item) => (
                  <LinkComponent
                    key={item.title}
                    href={item.link}
                    className="hover:underline cursor-pointer"
                  >
                    {item.title}
                  </LinkComponent>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col md:flex-row justify-between items-center px-10 my-8 w-full gap-8">
        <a
          href={studioCard.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto"
        >
          <div
            className={cn(
              "group rounded-3xl px-4 py-4 w-full md:w-[320px] flex items-center mt-10 md:mt-0 justify-between transition cursor-pointer",
              colors.card
            )}
          >
            <div className="flex items-center gap-4 h-14 pl-8">
              <div className="flex flex-col gap-1">
                <h3
                  className={cn(
                    "text-2xl font-bold leading-none transition",
                    colors.cardTitle,
                    headingFontClassName,
                  )}
                >
                  {studioCard.name}
                </h3>
                <p
                  className={cn(
                    "text-xs mt-1 pl-2 transition",
                    colors.cardDescription
                  )}
                >
                  {studioCard.description}
                </p>
              </div>
            </div>

            <div className={cn("transition", colors.cardIcon)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 19 22"
                className="w-6 h-6"
              >
                <path
                  stroke="currentColor"
                  strokeWidth="2"
                  d="M18 14v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"
                />
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="m11 13 6.5-6.5"
                />
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13.5 6H18v4.5"
                />
              </svg>
            </div>
          </div>
        </a>

        <div className="flex gap-3 items-center justify-center">
          {resolvedIconsLink.linkedIn ? (
            <a
              href={resolvedIconsLink.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className={cn(
                  "h-12 w-12 rounded-full flex items-center justify-center transition cursor-pointer group",
                  colors.social
                )}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className={cn("h-5 w-5 transition", colors.socialIcon)}
                >
                  <path
                    fill="currentColor"
                    d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"
                  />
                </svg>
              </span>
            </a>
          ) : null}

          {resolvedIconsLink.X ?? resolvedIconsLink.x ? (
            <a
              href={(resolvedIconsLink.X ?? resolvedIconsLink.x) as string}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className={cn(
                  "h-12 w-12 rounded-full flex items-center justify-center cursor-pointer group transition",
                  colors.social
                )}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  className={cn("h-5 w-5 transition", colors.socialIcon)}
                >
                  <path
                    fill="currentColor"
                    d="M11.905 8.47 19.35 0h-1.764L11.12 7.353 5.956 0H0l7.809 11.12L0 20h1.764l6.827-7.766L14.044 20H20M2.4 1.302h2.71l12.476 17.46h-2.71"
                  />
                </svg>
              </span>
            </a>
          ) : null}

          {resolvedIconsLink.instagram ? (
            <a
              href={resolvedIconsLink.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className={cn(
                  "h-12 w-12 rounded-full flex items-center justify-center cursor-pointer group transition",
                  colors.social
                )}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className={cn("h-5 w-5 transition", colors.socialIcon)}
                >
                  <path
                    fill="currentColor"
                    d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.67 1.07-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m6.41-10.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88"
                  />
                </svg>
              </span>
            </a>
          ) : null}
        </div>
      </div>

      <div className="px-10 mt-8 pb-10 pt-20">
        <div className={cn("flex  gap-6 gap-y-3 text-sm mb-6", colors.text)}>
          {legalLinks.map((privacy) => (
            <LinkComponent
              key={privacy.title}
              href={privacy.link}
              className="hover:underline cursor-pointer"
            >
              {privacy.title}
            </LinkComponent>
          ))}
        </div>
        <p className={cn("text-sm mb-4", colors.copyright)}>{copyrightText}</p>
      </div>
    </footer>
  );
};

function getFooterColors(inverted: boolean) {
  if (inverted) {
    return {
      root: "bg-inverse",
      text: "text-fg-inverse",
      muted: "text-fg-inverse/50",
      border: "border-fg-inverse/10",
      card: "bg-fg-inverse/10 hover:bg-fg-inverse",
      cardTitle: "text-fg-inverse group-hover:text-fg",
      cardDescription: "text-fg-inverse/50 group-hover:text-fg",
      cardIcon: "text-fg-inverse group-hover:text-fg",
      social: "bg-fg-inverse/10 hover:bg-fg-inverse",
      socialIcon: "text-fg-inverse group-hover:text-fg",
      copyright: "text-fg-inverse/65",
    };
  }

  return {
    root: "bg-canvas",
    text: "text-fg",
    muted: "text-fg-muted",
    border: "border-border",
    card: "bg-subtle hover:bg-fg",
    cardTitle: "text-fg group-hover:text-canvas",
    cardDescription: "text-fg-muted group-hover:text-canvas",
    cardIcon: "text-fg group-hover:text-canvas",
    social: "bg-subtle hover:bg-fg",
    socialIcon: "text-fg group-hover:text-canvas",
    copyright: "text-fg-muted",
  };
}

export default Footer;
