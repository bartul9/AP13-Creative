import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
};

/** Inner-page hero: same canvas as the home hero, kicker, display title, lead. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative">
      <div className="hero-bg" aria-hidden="true">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
      </div>
      <div className="shell relative pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="max-w-3xl">
          <p className="kicker intro">{eyebrow}</p>
          <h1 className="display intro mt-6" style={{ ["--d" as string]: 1 }}>
            {title}
          </h1>
          {description && (
            <p className="lead intro mt-6 max-w-2xl" style={{ ["--d" as string]: 2 }}>
              {description}
            </p>
          )}
          {children && (
            <div className="intro mt-8" style={{ ["--d" as string]: 3 }}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
