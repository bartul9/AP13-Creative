import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { BOOKING_EXTERNAL, BOOKING_URL, EMAIL } from "@/lib/site";

const groups = [
  {
    title: "Services",
    links: [
      { href: "/services#integrations", label: "AI integrations" },
      { href: "/services#automation", label: "AI agents & automation" },
      { href: "/services#knowledge", label: "Knowledge assistants" },
      { href: "/services#assistants", label: "Chat & voice assistants" },
      { href: "/services#products", label: "AI-native apps" },
      { href: "/services#strategy", label: "AI strategy & audit" },
    ],
  },
  {
    title: "AP13",
    links: [
      { href: "/#pilot", label: "The 2-week pilot" },
      { href: "/projects", label: "Work" },
      { href: "/about", label: "About" },
      { href: "/#faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="shell grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark />
          <p className="t-small mt-5 max-w-xs">
            AI integrations and automation, built by one senior engineer in Split, Croatia, for teams in the EU and US.
          </p>
          <p className="mt-6 flex flex-col gap-2 text-[0.9375rem]">
            <a href={`mailto:${EMAIL}`} className="link w-fit">
              {EMAIL}
            </a>
            <Link href={BOOKING_URL} {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link w-fit">
              Book a free call
            </Link>
          </p>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title} className="md:col-span-3">
            <h2 className="text-[0.9375rem] font-semibold">{g.title}</h2>
            <ul className="mt-3 space-y-1">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="inline-block py-1 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="shell">
        <div className="flex flex-col justify-between gap-2 border-t border-rule py-6 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} AP13</p>
        <a href="https://www.linkedin.com/company/ap13-dev" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          LinkedIn
        </a>
        </div>
      </div>
    </footer>
  );
}
