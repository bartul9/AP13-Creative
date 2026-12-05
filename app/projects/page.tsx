import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CaseFile } from "@/components/case-file";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A current AI project in detail: natural-language property search and lead qualification for an Austrian real-estate platform.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={
          <>
            One real project, <span className="text-gradient">in detail.</span>
          </>
        }
        description="No wall of logos. One current project, explained properly: the problem, what I built, and where a person stays in charge."
      />

      <section className="theme-dark section relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55rem_30rem_at_90%_0%,rgba(34,211,234,0.14),transparent_70%)]" />
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_80%_10%,#000,transparent)]" />
        <div className="shell relative">
          <CaseFile />
        </div>
      </section>

      <CtaSection
        title="Want your workflow to be the next case file?"
        description="Start with a 2-week pilot: one workflow, your real data, a measured result."
        secondaryLabel="See the pilot"
        secondaryHref="/#pilot"
      />
    </>
  );
}
