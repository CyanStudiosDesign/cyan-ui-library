"use client";

import { useState } from "react";
import styles from "@/app/harbour/home.module.css";

const installCommand = "npm install @cyanstudios/sdk";
const audiences = [
  { id: "humans", label: "For humans" },
  { id: "agents", label: "For agents" },
] as const;

export default function SdkQuickstart() {
  const [audience, setAudience] =
    useState<(typeof audiences)[number]["id"]>("humans");
  const [notice, setNotice] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setNotice("copied");
    } catch {
      setNotice("error");
    }
  }

  return (
    <div className={styles.quickstart}>
      <div
        className={styles.audience}
        role="group"
        aria-label="SDK setup instructions"
      >
        {audiences.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={audience === id}
            onClick={() => {
              setAudience(id);
              setNotice("idle");
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div>
        <div className={styles.commandPill} data-audience={audience}>
          <div
            className={styles.commandFace}
            data-face="humans"
            inert={audience !== "humans"}
          >
            <span className={styles.commandPrompt} aria-hidden="true">
              $
            </span>
            <code>{installCommand}</code>
            <button
              aria-label="Copy install command"
              title={notice === "copied" ? "Copied" : "Copy install command"}
              className={styles.copyButton}
              type="button"
              onClick={copy}
            >
              <span
                aria-hidden="true"
                className={
                  notice === "copied" ? styles.copiedIcon : styles.copyIcon
                }
              />
            </button>
          </div>
          <div
            className={styles.commandFace}
            data-face="agents"
            inert={audience !== "agents"}
          >
            <span className={styles.agentNotice}>MCP coming soon</span>
          </div>
        </div>
        <span
          role="status"
          className={notice === "error" ? styles.copyError : "sr-only"}
        >
          {notice === "copied"
            ? "Install command copied."
            : notice === "error"
              ? "Select and copy the command manually."
              : ""}
        </span>
      </div>
    </div>
  );
}
