"use client";

import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";
import { playSound } from "@/lib/sound-engine";

export default function ExploreDocsButton() {
  const router = useRouter();

  return (
    <ActionButton
      material="clear"
      size="lg"
      icon={<BookOpen className="size-4" />}
      pendingLabel="Opening"
      successLabel="Ready"
      className="!text-fg"
      onAction={async () => {
        playSound("select");
        await new Promise((resolve) => setTimeout(resolve, 450));
        window.setTimeout(() => {
          router.push("/harbour/docs");
        }, 650);
      }}
    >
      Explore Docs
    </ActionButton>
  );
}
