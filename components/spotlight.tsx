import type { ElementType, ReactNode } from "react";

/** Plain wrapper (the cursor glow was removed in the Run Log redesign). */
export function Spotlight({ children, className, as }: { children: ReactNode; className?: string; as?: ElementType }) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={className}>{children}</Tag>;
}

export default Spotlight;
