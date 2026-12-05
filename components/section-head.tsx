import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Ruled entry header: `03 / CASE FILE ............ descriptor` */
export function SectionHead({
  no,
  label,
  note,
  className,
}: {
  no: string;
  label: string;
  note?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rule-top entry-head", className)}>
      <span>
        <b>{no}</b> / {label}
      </span>
      {note ? <span className="hidden text-right sm:block">{note}</span> : null}
    </div>
  );
}
