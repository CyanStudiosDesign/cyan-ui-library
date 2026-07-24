import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `export default function AvatarDemo() {
  return (
    <div className="flex w-full justify-center">
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="User Profile"
        fallbackText="SP"
      />
    </div>
  );
}`;

export const avatarProfileDoc: ComponentDoc = {
  slug: "avatar",
  title: "Avatar Profile",
  description:
    "A circular profile picture holder that handles user photos. If a photo fails to load or is missing, it instantly displays clean text initials instead so your layout never looks broken.",

  installation: {
    command: "cyan add avatar",
    manual: [
      "Copy the avatar-profile component file into your local components/ui directory.",
      "Ensure the shared cn utility and global design tokens are available.",
    ],
  },

  usage: {
    importCode: `import { AvatarProfile } from "@/components/ui/avatar";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "avatar-default",
      title: "Default Profile View",
      description: "The standard base rendering layout wrapper for displaying user profile elements cleanly.",
      previewKey: "avatar-default",
      code: `import { AvatarProfile } from "@/components/ui/avatar";

export default function AvatarDefaultDemo() {
  return (
    <div className="flex w-full justify-center">
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="User Profile"
        fallbackText="SP"
      />
    </div>
  );
}`,
    },
    {
      id: "avatar-states",
      title: "Profile Display States",
      description: "A comprehensive view tracking side-by-side active images alongside triggered fallback states.",
      previewKey: "avatar-display-states",
      code: `import { AvatarProfile } from "@/components/ui/avatar";

export default function AvatarStatesGroup() {
  return (
    <div className="flex items-center justify-center gap-6 flex-wrap w-full">
      {/* 1. Active Photo State */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-fg-muted">With Photo</span>
        <AvatarProfile
          imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
          imageAlt="User Profile"
          fallbackText="SP"
        />
      </div>

      {/* 2. Automatic Text Fallback State */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-fg-muted">Fallback Triggered</span>
        <AvatarProfile
          imageUrl="https://invalid-link-example.com/broken-image.jpg"
          imageAlt="User Profile"
          fallbackText="JD"
        />
      </div>

      {/* 3. Empty String State */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-fg-muted">No Photo Provided</span>
        <AvatarProfile
          imageUrl=""
          imageAlt="Guest User"
          fallbackText="?"
        />
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "imageUrl",
      type: "string",
      description:
        "The web link or file path address pointing to the user's profile image.",
    },
    {
      name: "imageAlt",
      type: "string",
      description:
        "Alternative text describing the picture. Crucial for screen readers and accessibility tools.",
    },
    {
      name: "fallbackText",
      type: "string",
      description:
        "The letters or symbol (usually 1 to 3 initials) to show inside the circle if the photo breaks or isn't uploaded.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style rules passed onto the outer element wrapper to override structural sizing parameters.",
    },
    {
      name: "imageClassName",
      type: "string",
      defaultValue: "undefined",
      description: "Custom classes applied to the native image element.",
    },
    {
      name: "imageProps",
      type: "React.ImgHTMLAttributes<HTMLImageElement>",
      defaultValue: "undefined",
      description: "Additional native image attributes.",
    },
  ],
};
