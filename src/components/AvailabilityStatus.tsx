"use client";

import { useState } from "react";
import { copyToClipboard } from "@/lib/clipboard";

export interface AvailabilityStatusProps {
  email?: string;
  location?: string;
  responseTime?: string;
}

export default function AvailabilityStatus({
  email = "frankie.dev404@gmail.com",
  location,
  responseTime = "24h",
}: AvailabilityStatusProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(email);
    if (ok) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <div className="inline-flex items-start sm:items-center gap-2.5 rounded-full border border-white/[0.08] bg-surface/85 px-4 py-2 sm:py-1.5 font-mono text-xs tracking-wide text-ink-muted max-w-full">
      {/* Live status indicator in Crisp Mint (#34D399) */}
      <span
        className="w-1.5 h-1.5 rounded-full bg-mint shrink-0 mt-[5px] sm:mt-0"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
        <span className="leading-snug">
          Open to work{location ? ` · ${location}` : ""} · Replies within {responseTime}
        </span>

        <span className="hidden sm:inline text-ink/25" aria-hidden="true">
          ·
        </span>

        {/* Copy button with Electric Sky underline */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          className="inline-flex items-center min-h-[36px] sm:min-h-0 px-1.5 -mx-1.5 -my-1.5 sm:my-0 text-ink underline decoration-accent underline-offset-4 hover:text-accent active:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent cursor-pointer"
        >
          <span aria-live="polite">
            {copied ? "Copied" : "Copy email"}
          </span>
        </button>
      </div>
    </div>
  );
}
