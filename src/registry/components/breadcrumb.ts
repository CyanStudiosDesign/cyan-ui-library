import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `export default function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>
            Dashboard
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`;

export const breadcrumbDoc: ComponentDoc = {
  slug: "breadcrumb",
  title: "Breadcrumb",
  description:
    "A lightweight, accessible, and composable breadcrumb navigation system following a compound component architecture to display hierarchical page paths cleanly.",

  installation: {
    command: "cyan add breadcrumb",
    manual: [
      "Install the structural layout packages by running: npm install @radix-ui/react-slot lucide-react",
      "Copy the breadcrumb component file directly into your local components/ui directory.",
      "Verify that your design system colors correctly expose text-link, text-fg, and focus-ring-visible attributes.",
    ],
  },

  usage: {
    importCode: `import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Breadcrumb",
    children: [
      {
        name: "BreadcrumbList",
        children: [
          {
            name: "BreadcrumbItem",
            children: [{ name: "BreadcrumbLink" }],
          },
          { name: "BreadcrumbSeparator" },
          {
            name: "BreadcrumbItem",
            children: [{ name: "BreadcrumbPage" }],
          },
        ],
      },
    ],
  },

  examples: [
    {
      id: "complete-tree",
      title: "Multi-Level Complete Path",
      description: "A standard navigation stream demonstrating multiple layout items linked in sequence to represent an explicit product path structure.",
      previewKey: "breadcrumb-complete",
      code: `import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function CompleteBreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/products">Products</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>MacBook Pro</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
    },
    {
      id: "collapsed-tree",
      title: "Collapsed Paths and Custom Separators",
      description: "A compressed navigation tree arrangement utilizing an ellipsis spacer panel element alongside custom text separators to handle deep layouts safely.",
      previewKey: "breadcrumb-collapsed",
      code: `import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb";

export default function CollapsedBreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbEllipsis />
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
    },
    {
      id: "aschild-linkage",
      title: "Custom Router Link Integration",
      description: "Demonstrates slot forwarding mechanics with a custom router-compatible link component.",
      previewKey: "breadcrumb-aschild",
      code: `import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { forwardRef } from "react";

const RouterLink = forwardRef(function RouterLink(props, ref) {
  return <a ref={ref} {...props} />;
});

export default function AsChildBreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <RouterLink href="/dashboard">Dashboard</RouterLink>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>→</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>System Overrides</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
    },
  ],

  props: [
    {
      name: "BreadcrumbLink.asChild",
      type: "boolean",
      defaultValue: "false",
      description:
        "When active, swaps the base anchor primitive tag framework out for a Radix Slot layer to pass custom layout rules and parameters straight onto custom router links.",
    },
    {
      name: "BreadcrumbSeparator.children",
      type: "React.ReactNode",
      description:
        "Optional slot property used to replace the default vector chevron indicator graphics with custom characters, symbols, or text separators.",
    },
    {
      name: "BreadcrumbList.className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style class string parameter appended onto the internal ordered list wrapper element to configure custom wrapping behaviors, paddings, or grid adjustments.",
    },
  ],
};
