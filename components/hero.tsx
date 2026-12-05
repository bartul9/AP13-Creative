import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RunDemo } from "@/components/run-demo";
import { AVAILABILITY, BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";

const facts = [
  { value: "6+ years", label: "shipping production software" },
  { value: "2 weeks", label: "to a working prototype on your data" },
  { value: "100% yours", label: "code, prompts and accounts" },
  { value: "Split, EU", label: "working with EU & US teams" },
];

const connected = ["Inbox", "CRM", "Billing", "Calendar", "Docs", "Slack"];

const tools = [
  "OpenAI",
  "Anthropic Claude",
  "Google Gemini",
  "Vercel AI SDK",
  "LangGraph",
  "MCP",
  "pgvector",
  "Supabase",
  "n8n",
  "Next.js",
  "Python",
];

export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      <div className="hero-bg" aria-hidden="true">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
      </div>

      <div className="shell relative pb-14 pt-32 md:pb-20 md:pt-40">
        <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <p className="intro inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pl-3 pr-3.5 text-sm font-medium text-muted-foreground shadow-e1 backdrop-blur">
              <span className="status-dot" />
              {AVAILABILITY || "AI integrations & automation studio"}
            </p>
            <h1 className="display intro mt-6" style={{ ["--d" as string]: 1 }}>
              AI that works <span className="text-gradient">inside</span> your business.
            </h1>
            <p className="lead intro mt-6 max-w-xl" style={{ ["--d" as string]: 2 }}>
              I&apos;m Luka. I build AI agents and integrations that plug into
              your inbox, CRM, documents and apps, do the repetitive work, and
              ask a person before anything important. Shipped to production,
              not just to a demo.
            </p>
            <div className="intro mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: 3 }}>
              <Button asChild size="lg">
                <Link href={BOOKING_URL} {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  Book a free 30-minute call
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#pilot">See the 2-week pilot</Link>
              </Button>
            </div>
            <p className="intro mt-5 text-sm text-faint" style={{ ["--d" as string]: 4 }}>
              No pitch deck. I tell you honestly whether AI is a fit.
            </p>
          </div>

          <div className="intro-pop relative mx-auto w-full max-w-[34rem] lg:mx-0 lg:justify-self-end">
            <div aria-hidden="true" className="absolute -inset-x-6 -bottom-8 top-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(34,211,234,0.35),transparent)] blur-2xl" />
            <div className="ticks">
              <div className="bezel relative">
                <RunDemo />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-2.5 pb-1.5 pt-3">
                  <span className="label">Connected</span>
                  {connected.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-[var(--success)]" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl className="intro mt-16 grid grid-cols-2 gap-y-8 border-t border-line pt-8 md:mt-20 md:grid-cols-4" style={{ ["--d" as string]: 5 }}>
          {facts.map((f) => (
            <div key={f.value} className="pr-6 md:border-l md:border-line md:pl-6 md:first:border-l-0 md:first:pl-0">
              <dt className="font-display text-2xl font-semibold tracking-tight md:text-[1.75rem]">{f.value}</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-snug text-muted-foreground">{f.label}</dd>
            </div>
          ))}
        </dl>

        <div className="intro mt-10 flex flex-wrap items-center gap-x-2 gap-y-2.5" style={{ ["--d" as string]: 6 }}>
          <span className="label mr-2">I build with</span>
          {tools.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
