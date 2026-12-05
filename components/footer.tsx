import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BOOKING_EXTERNAL, BOOKING_URL, EMAIL } from "@/lib/site";

const groups = [
  {
    title: "Site",
    links: [
      { href: "/projects", label: "Work" },
      { href: "/services", label: "Services" },
      { href: "/#pilot", label: "2-week pilot" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services#integrations", label: "AI integrations" },
      { href: "/services#automation", label: "Agents & automation" },
      { href: "/services#knowledge", label: "Knowledge assistants" },
      { href: "/services#products", label: "AI-native apps" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="theme-dark">
      <div className="section-shell pb-10 pt-20">
        <p className="display max-w-[16ch] text-[clamp(2.4rem,5.6vw,5rem)]">
          Less copy-paste. <span className="text-primary">More work that matters.</span>
        </p>
        <Link
          href={BOOKING_URL}
          {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="btn-hard mt-10 inline-flex h-12 items-center gap-2 px-6 text-[15px] font-semibold transition-[transform,box-shadow] duration-150"
        >
          Book a 30-minute call <ArrowRight className="size-4" />
        </Link>

        <div className="mt-20 grid border-t border-strong sm:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title} className="border-b border-border py-6 sm:border-b-0 sm:pr-6 sm:[&+&]:border-l sm:[&+&]:pl-6">
              <h3 className="label-caps">{g.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-[15px]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="py-6 sm:border-l sm:border-border sm:pl-6">
            <h3 className="label-caps">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <a href={`mailto:${EMAIL}`} className="link-underline break-all">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/ap13-dev" target="_blank" rel="noopener noreferrer" className="link-underline">
                  LinkedIn
                </a>
              </li>
              <li className="text-muted-foreground">Split, Croatia · remote</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} AP13 · Luka Bartulović</span>
          <span>Built by hand in Croatia</span>
        </div>
      </div>
    </footer>
  );
}
