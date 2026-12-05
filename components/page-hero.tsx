import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
};

/** Inner-page hero: ruled entry header, oversized display headline, lead copy. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="section-shell pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="rule-top entry-head anim-fade">
        <span>
          <b>AP13</b> / {eyebrow}
        </span>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <h1 className="anim-rise text-balance text-[clamp(2.9rem,7vw,6.5rem)]">{title}</h1>
        {description && (
          <p className="anim-rise text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed [animation-delay:120ms]">
            {description}
          </p>
        )}
      </div>
      {children && <div className="anim-rise mt-8 [animation-delay:220ms]">{children}</div>}
    </section>
  );
}
