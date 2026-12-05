"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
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

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[60] bg-canvas/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`relative ${maxWidthClass} w-full max-h-[90dvh] flex flex-col bg-surface border border-white/12 rounded-2xl p-4 sm:p-6 shadow-2xl overflow-hidden`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.08] mb-3.5 shrink-0">
              <span className="text-xs font-mono text-sky-300 uppercase tracking-wider truncate">
                {headerLabel || title}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-ink-muted hover:text-ink rounded-full hover:bg-white/[0.08] active:bg-white/[0.12] active:scale-95 transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:outline-1 focus-visible:outline-accent"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain min-h-0 flex-1 pr-0.5">
              {children}
            </div>

            {footer && (
              <div className="mt-3.5 pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
