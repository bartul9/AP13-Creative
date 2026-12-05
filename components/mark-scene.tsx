"use client";

import type { ReactNode } from "react";
import { useScene } from "@/components/motion/scene";
import { cn } from "@/lib/utils";

/** Wrapper that feeds --enter to any `.mark` highlighter inside it. */
export function MarkScene({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScene();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={cn("scene", className)}>
      {children}
    </div>
  );
}
