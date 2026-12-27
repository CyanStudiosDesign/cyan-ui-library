"use client";

import React, { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface TextTypeProps {
  text: string | string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  loop?: boolean;
  showCursor?: boolean;
  cursorCharacter?: string;
  cursorClassName?: string;
  className?: string;
}

export function TextType({
  text,
  typingSpeed = 65,
  deletingSpeed = 35,
  pauseDuration = 1600,
  loop = true,
  showCursor = true,
  cursorCharacter = "|",
  cursorClassName,
  className,
}: TextTypeProps) {
  const phrases = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);
  const reduced = useReducedMotion();

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex % Math.max(1, phrases.length)] ?? "";

  useEffect(() => {
    if (reduced) {
      setCharIndex(currentPhrase.length);
      return;
    }

    let timeout = 0;

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = window.setTimeout(() => {
        setCharIndex((c) => c + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      if (!loop && phraseIndex >= phrases.length - 1) return;
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && charIndex > 0) {
      timeout = window.setTimeout(() => {
        setCharIndex((c) => c - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((p) => (p + 1) % phrases.length);
    }

    return () => window.clearTimeout(timeout);
  }, [
    charIndex,
    currentPhrase,
    deletingSpeed,
    isDeleting,
    loop,
    pauseDuration,
    phraseIndex,
    phrases.length,
    reduced,
    typingSpeed,
  ]);

  const displayed = reduced ? currentPhrase : currentPhrase.slice(0, charIndex);

  return (
    <span className={cn("inline-flex items-baseline", className)}>
      <span>{displayed}</span>
      {showCursor && (
        <span
          aria-hidden="true"
          className={cn(
            "ml-0.5 inline-block animate-pulse font-normal",
            cursorClassName,
          )}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  );
}

export default TextType;
