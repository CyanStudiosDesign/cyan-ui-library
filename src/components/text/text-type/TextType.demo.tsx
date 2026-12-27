"use client";

import { TextType } from "./TextType";

export function Playground({ values }: { values: Record<string, string> }) {
  const typingSpeed = Number(values.typingSpeed ?? "65");
  const deletingSpeed = Number(values.deletingSpeed ?? "35");
  const pauseDuration = Number(values.pauseDuration ?? "1600");
  const showCursor = values.showCursor !== "false";

  const rawText = values.text || "Fluid motion,Soft sound,Tactile feedback";
  const phrases = rawText.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="flex justify-center p-4">
      <TextType
        text={phrases.length > 0 ? phrases : ["Fluid motion"]}
        typingSpeed={Number.isFinite(typingSpeed) ? typingSpeed : 65}
        deletingSpeed={Number.isFinite(deletingSpeed) ? deletingSpeed : 35}
        pauseDuration={Number.isFinite(pauseDuration) ? pauseDuration : 1600}
        showCursor={showCursor}
        cursorCharacter={values.cursorCharacter || "|"}
        className="text-2xl font-semibold tracking-tight text-fg"
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex justify-center p-4">
      <TextType
        text={["Fluid motion.", "Soft sound.", "Tactile feedback."]}
        className="text-2xl font-semibold tracking-tight text-fg"
      />
    </div>
  );
}
