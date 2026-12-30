"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, HelpCircle } from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { useTheme } from "@/components/providers/theme";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  category: string;
  items: FaqItem[];
}

export interface FaqPageData {
  badge: string;
  title: string;
  subtitle: string;
  docsHref: string;
  docsLabel: string;
  groups: FaqGroup[];
}

export function FaqPage({ data }: { data: FaqPageData }) {
  const { theme } = useTheme();
  const firstItemId = data.groups[0]?.items[0]?.id;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    ),
  };

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen px-6 pb-28 pt-36 transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        <header className="flex flex-col items-start gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted">
            <HelpCircle className="h-3.5 w-3.5" />
            {data.badge}
          </span>
          <Text
            variant="h1"
            className="text-3xl font-normal tracking-tight text-fg sm:text-5xl"
          >
            {data.title}
          </Text>
          <Text
            variant="lead"
            className="max-w-2xl text-sm font-light leading-relaxed text-fg-muted sm:text-base"
          >
            {data.subtitle}
          </Text>
          <div className="mt-1">
            <FluidButton
              asChild
              material="tinted"
              color="#0ea5e9"
              size="md"
              icon={<BookOpen className="size-4" />}
            >
              <Link href={data.docsHref}>
                <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                  <span>{data.docsLabel}</span>
                  <ArrowRight className="size-3.5 shrink-0" />
                </span>
              </Link>
            </FluidButton>
          </div>
        </header>

        <div className="flex flex-col gap-10">
          {data.groups.map((group, groupIdx) => (
            <section
              key={group.category}
              className="flex flex-col gap-4 border-t border-border pt-8"
            >
              <Text variant="h2" className="text-lg font-semibold tracking-tight text-fg">
                {group.category}
              </Text>
              <Accordion
                type="single"
                defaultValue={groupIdx === 0 ? firstItemId : undefined}
              >
                {group.items.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm leading-relaxed text-fg-muted">
                        {item.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
