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
        title="One real project, in detail."
        description="No wall of logos. One current project, explained properly: the problem, what I built, and where a person stays in charge."
      />

      <section className="band-ink">
        <div className="shell py-20 md:py-28">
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
