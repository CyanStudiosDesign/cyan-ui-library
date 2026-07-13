import { Footer } from "@/components/blocks/footer";

const columns = [
  {
    heading: "Product",
    items: [
      { title: "Components", link: "/components" },
      { title: "Docs", link: "/docs/introduction" },
      { title: "CLI", link: "/docs/cli" },
    ],
  },
  {
    heading: "Library",
    items: [
      { title: "Blocks", link: "/components" },
      { title: "Date Picker", link: "/docs/component/date-picker" },
      { title: "Terminal Code", link: "/docs/component/terminal-code" },
    ],
  },
  {
    heading: "Company",
    items: [
      { title: "Studio", link: "/" },
      { title: "GitHub", link: "https://github.com" },
      { title: "Support", link: "/docs/introduction" },
    ],
  },
];

export function FooterDefaultPreview() {
  return (
    <div className="w-full overflow-hidden rounded-radius border border-border">
      <Footer
        className="min-h-0"
        columns={columns}
        studioCard={{
          name: "Cyan UI",
          description: "Reusable product components",
          link: "/",
        }}
        socialLinks={{
          linkedIn: "https://linkedin.com",
          x: "https://x.com",
          instagram: "https://instagram.com",
        }}
        legalLinks={[
          { title: "Privacy", link: "/privacy" },
          { title: "Terms", link: "/terms" },
          { title: "License", link: "/license" },
        ]}
      />
    </div>
  );
}

export function FooterCustomPreview() {
  return (
    <div className="w-full overflow-hidden rounded-radius border border-border">
      <Footer
        logo={
          <span className="inline-flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-radius bg-fg-inverse text-fg font-bold">
              CX
            </span>
            <span className="font-semibold">Cyan Experience</span>
          </span>
        }
        footerData={columns.slice(0, 2)}
        studioCard={{
          name: "Studio",
          description: "Interfaces and systems",
          link: "/components",
        }}
        iconsLink={{
          linkedIn: "https://linkedin.com",
          X: "https://x.com",
        }}
        copyrightText="© 2026 Cyan Experience."
      />
    </div>
  );
}
