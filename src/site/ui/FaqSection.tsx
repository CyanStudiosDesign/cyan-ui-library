import Link from "next/link";
import { ArrowRight, BookOpen, HelpCircle } from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

interface FaqSectionProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  items: readonly FaqEntry[];
  moreHref?: string;
  moreLabel?: string;
  className?: string;
}

export default function FaqSection({
  badge = "FAQ",
  title = "Frequently Asked Questions",
  subtitle,
  items,
  moreHref,
  moreLabel = "Read Docs",
  className,
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-section-heading"
      className={cn("mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24", className)}
    >
      <div className="flex flex-col gap-12">
        <header className="flex flex-col items-start gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted">
            <HelpCircle className="h-3.5 w-3.5" />
            {badge}
          </span>
          <Text
            id="faq-section-heading"
            variant="h2"
            className="text-2xl font-medium tracking-tight text-fg sm:text-4xl"
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              variant="lead"
              className="max-w-2xl text-sm font-light leading-relaxed text-fg-muted sm:text-base"
            >
              {subtitle}
            </Text>
          ) : null}
          {moreHref ? (
            <div className="mt-1">
              <FluidButton
                asChild
                material="tinted"
                color="#0ea5e9"
                size="md"
                icon={<BookOpen className="size-4" />}
              >
                <Link href={moreHref}>
                  <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                    <span>{moreLabel}</span>
                    <ArrowRight className="size-3.5 shrink-0" />
                  </span>
                </Link>
              </FluidButton>
            </div>
          ) : null}
        </header>

        <div className="flex flex-col gap-4 border-t border-border pt-8">
          <Accordion type="single" defaultValue={items[0]?.id}>
            {items.map((item) => (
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
        </div>
      </div>
    </section>
  );
}
