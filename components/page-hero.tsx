import type { ReactNode } from "react";

type PageHeroProps = {
  title: ReactNode;
  description?: string;
  children?: ReactNode;
};

/** Inner-page opening: title and one-line intro, left aligned on the grid. */
export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="border-b border-rule">
      <div className="shell grid gap-6 pb-14 pt-16 md:pb-20 md:pt-24 lg:grid-cols-12">
        <h1 className="t-display lg:col-span-8">{title}</h1>
        {description && <p className="t-lead max-w-2xl lg:col-span-7">{description}</p>}
        {children && <div className="lg:col-span-12">{children}</div>}
      </div>
    </section>
  );
}
