# Footer

A reusable footer block with mobile accordion navigation, desktop link columns, a studio CTA card, social links, and legal links.

## Import

```tsx
import { Footer } from "@/components/blocks/footer";
```

## Usage

```tsx
export default function FooterDemo() {
  return <Footer />;
}
```

Footer follows the active theme by default. Use `inverse` when you want the
opposite token palette.

## Custom Data

```tsx
<Footer
  inverse
  logoSrc="/Logo.png"
  columns={[
    {
      heading: "Product",
      items: [
        { title: "Components", link: "/components" },
        { title: "Docs", link: "/docs/introduction" },
      ],
    },
  ]}
  studioCard={{
    name: "Cyan Studio",
    description: "Reusable components",
    link: "/",
  }}
  socialLinks={{
    linkedIn: "https://linkedin.com",
    x: "https://x.com",
    instagram: "https://instagram.com",
  }}
/>
```

## Notes

- Mobile link groups use the project Accordion component.
- Internal links use `next/link`; external links render as anchors.
- Styling uses global tokens such as `bg-canvas`, `text-fg`, `border-border`, and `bg-inverse`.
- The component accepts the original `footerData` and `iconsLink` prop names from the source snippet as aliases for `columns` and `socialLinks`.
- When no `logo` or `logoSrc` is provided, a text logo fallback is rendered.
