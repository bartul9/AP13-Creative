import { cn } from "@/lib/utils";

/** AP13 wordmark: name set in the display face, with a two-station route mark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 34 16" className="h-4 w-[2.125rem]" aria-hidden="true">
        <path d="M5 8 H29" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="6" cy="8" r="4.25" fill="var(--background)" stroke="var(--line)" strokeWidth="3" />
        <circle cx="28" cy="8" r="4.25" fill="var(--background)" stroke="var(--human)" strokeWidth="3" />
      </svg>
      <span className="font-display text-[1.1875rem] font-bold leading-none tracking-[-0.01em] [font-stretch:118%]">AP13</span>
    </span>
  );
}
