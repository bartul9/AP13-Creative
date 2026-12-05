import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section heading: title on the left, optional one-line intro on the right. No kicker. */
export function SecHead({ title, intro, className, id }: { title: ReactNode; intro?: ReactNode; className?: string; id?: string }) {
  return (
    <div className={cn("sec-head", className)}>
      <h2 id={id} className="t-h2">
        {title}
      </h2>
      {intro && <p className="t-body max-w-md lg:justify-self-end">{intro}</p>}
    </div>
  );
}
