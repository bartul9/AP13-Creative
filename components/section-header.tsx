import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { Words } from "@/components/words";

type SectionHeaderProps = {
  kicker: string;
  /** section number shown before the label, e.g. "01" */
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  /** content placed on the right on wide screens (a link, a note) */
  aside?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
};

/** The one section header used across the site: kicker, title, optional lead. */
export function SectionHeader({
  kicker,
  index,
  title,
  description,
  aside,
  align = "left",
  className,
  as: Tag = "h2",
}: SectionHeaderProps) {
  return (
    <Reveal
      group
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "mx-auto max-w-3xl text-center" : aside ? "flex flex-wrap items-end justify-between gap-x-10 gap-y-6" : "max-w-3xl",
        className,
      )}
    >
      <div className={cn(aside && "max-w-2xl")}>
        {index ? (
          <p className="eyebrow mb-6">
            <span className="eyebrow-num">{index}</span>
            {kicker}
          </p>
        ) : (
          <p className="kicker mb-5">{kicker}</p>
        )}
        <Tag className="h-section">{typeof title === "string" ? <Words text={title} /> : title}</Tag>
        {description && <p className={cn("lead mt-5", align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl")}>{description}</p>}
      </div>
      {aside && <div className="pb-1">{aside}</div>}
    </Reveal>
  );
}
