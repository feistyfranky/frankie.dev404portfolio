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
  location = "Takoradi, Ghana",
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
    <div className="inline-flex flex-col md:flex-row md:items-center gap-1.5 md:gap-2.5 rounded-md border border-border bg-surface px-3.5 py-2.5 md:py-2 font-mono text-xs tracking-wide text-muted max-w-full">
      <div className="flex items-center gap-2">
        {/* Status marker square */}
        <span
          className="w-1.5 h-1.5 bg-accent shrink-0"
          aria-hidden="true"
        />
        <span className="leading-snug">
          Open to work · {location} · Replies within {responseTime}
        </span>
      </div>

      <span className="hidden md:inline text-border" aria-hidden="true">
        ·
      </span>

      {/* Copy button with accent underline on its own line below on mobile */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className="self-start md:self-auto inline-flex items-center text-text underline decoration-accent underline-offset-4 hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
      >
        <span aria-live="polite">
          {copied ? "Copied" : "Copy email"}
        </span>
      </button>
    </div>
  );
}
