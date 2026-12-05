"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Global Framer Motion configuration respecting user reduced-motion preferences.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
