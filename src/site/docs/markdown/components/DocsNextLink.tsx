import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Text } from "@/components/ui/typography/Typography";

interface DocsNextLinkProps {
  href: string;
  title: string;
}

export function DocsNextLink({ href, title }: DocsNextLinkProps) {
  return (
    <nav aria-label="Next page" className="pt-4">
      <Link
        href={href}
        className="focus-ring-visible group flex items-center justify-between gap-4 rounded-radius border border-border bg-surface px-4 py-4 transition-colors hover:bg-subtle"
      >
        <span className="flex flex-col gap-1">
          <Text variant="caption">Next</Text>
          <Text variant="label">{title}</Text>
        </span>

        <ArrowRight
          aria-hidden="true"
          className="size-6 text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-fg"
        />
      </Link>
    </nav>
  );
}
