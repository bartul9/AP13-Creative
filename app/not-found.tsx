import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative overflow-x-clip">
      <div className="hero-bg" aria-hidden="true">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
      </div>
      <div className="shell relative flex min-h-[80vh] flex-col justify-center pb-20 pt-36">
        <p className="eyebrow">
          <span className="eyebrow-num">404</span>
          Page not found
        </p>
        <h1 className="display mt-6 max-w-4xl">This page isn&apos;t part of the system.</h1>
        <p className="lead mt-6">
          AP13 is one page now. Everything you were looking for is on it.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              Back to the homepage
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/#contact">Contact Luka</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
