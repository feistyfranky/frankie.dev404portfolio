"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

const emptySubscribe = () => () => {};

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  headerLabel?: string;
  maxWidthClass?: string;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Accessible, scroll-locked modal dialog rendered in a document.body portal
 * with Escape-key dismissal and mobile-friendly viewport constraints.
 */
export default function Modal({
  open,
  onClose,
  title,
  headerLabel,
  maxWidthClass = "max-w-3xl",
  footer,
  children,
}: ModalProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || !isClient) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[60] bg-bg flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`relative ${maxWidthClass} w-full max-h-[90dvh] flex flex-col bg-surface border border-border rounded-md p-4 sm:p-6 shadow-sm overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-border mb-3 shrink-0">
          <span className="text-xs font-mono text-muted uppercase tracking-wide truncate">
            {headerLabel || title}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-text hover:text-accent rounded-md border border-transparent hover:border-border transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain min-h-0 flex-1 pr-0.5">
          {children}
        </div>

        {footer && (
          <div className="mt-3 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
