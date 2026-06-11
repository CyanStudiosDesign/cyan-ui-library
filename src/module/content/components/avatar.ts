import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<AvatarProfile
  imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  imageAlt="User Profile"
  fallbackText="SP"
/>`;

const fallbackExampleCode = `<AvatarProfile
  imageUrl="https://invalid-link-example.com/broken-image.jpg"
  imageAlt="User Profile"
  fallbackText="JD"
/>`;

export const avatarProfileDoc: ComponentDoc = {
  slug: "avatar",
  title: "Avatar Profile",
  description:
    "A circular user profile image component that seamlessly switches to a styled text fallback upon media loading failures.",

  installation: {
    command: "cyan add avatar-profile",
    manual: [
      "Copy the avatar-profile component file into your components/ui directory.",
      "Ensure you use Next.js with Next/Image configuration and have declared the corresponding CSS global variable tokens.",
    ],
  },

  usage: {
    importCode: `import AvatarProfile from "@/components/ui/avatar-profile";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "default",
      title: "Default Profile",
      description: "Displays a fully circular responsive user profile image utilizing object-cover scaling metrics.",
      previewKey: "avatar-default",
      code: defaultExampleCode,
    },
    {
      id: "fallback",
      title: "Text Fallback",
      description: "Automatically triggers a centered layout text block displaying user initials when a broken resource URL is encountered.",
      previewKey: "avatar-fallback",
      code: fallbackExampleCode,
    },
  ],

  props: [
    {
      name: "imageUrl",
      type: "string",
      description: "The source path address or absolute link URL for the profile image layer.",
    },
    {
      name: "imageAlt",
      type: "string",
      description: "Critical descriptive fallback text passed to the image tag for screen readers and accessibility optimization.",
    },
    {
      name: "fallbackText",
      type: "string",
      description: "The explicit short string text character sequence (ideally 1-3 initials) rendered if loading triggers an error state.",
    },
  ],
};