import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ArrowUpRight, Linkedin, Mail, MapPin } from "lucide-react";
import { BOOKING_EXTERNAL, BOOKING_URL, EMAIL } from "@/lib/site";

const linkGroups = [
  {
    title: "Studio",
    links: [
      { href: "/#pilot", label: "How it works" },
      { href: "/#work", label: "Work" },
      { href: "/#about", label: "About" },
      { href: "/#pricing", label: "Packages" },
      { href: "/#faq", label: "FAQ" },
      { href: "/#contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/#integrations", label: "AI integrations" },
      { href: "/#automation", label: "AI agents & automation" },
      { href: "/#knowledge", label: "Knowledge assistants" },
      { href: "/#assistants", label: "Chat & voice assistants" },
      { href: "/#products", label: "AI-native apps" },
      { href: "/#strategy", label: "AI strategy & audit" },
      { href: "/#software", label: "Software development" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="theme-dark relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="shell relative pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg" aria-label="AP13 home">
              <Image src="/ap13-mark.png" alt="" width={88} height={88} className="size-11 rounded-xl border border-line object-cover" />
              <span className="font-display text-lg font-semibold tracking-tight">AP13</span>
            </Link>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted-foreground">
              AI integrations and automation, built and shipped by a small
              senior team. Your code, your accounts, your data.
            </p>
            <a
              href="https://www.linkedin.com/company/ap13-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AP13 on LinkedIn"
              className="mt-6 inline-flex size-11 items-center justify-center rounded-xl border border-line bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Linkedin className="size-[1.125rem]" />
            </a>
          </div>

          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title} className={group.title === "Services" ? "max-md:hidden" : undefined}>
              <h2 className="label">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="link-quiet text-[0.9375rem] text-muted-foreground">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="label">Get in touch</h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem] text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 size-4 flex-shrink-0 text-primary" />
                Split, Croatia · remote with EU &amp; US teams
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 size-4 flex-shrink-0 text-primary" />
                <a href={`mailto:${EMAIL}`} className="link-quiet break-all">
                  {EMAIL}
                </a>
              </li>
            </ul>
            <Link
              href={BOOKING_URL}
              {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="link-arrow mt-6"
            >
              Book a free call
              <ArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-7 text-sm text-faint sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AP13. All rights reserved.</p>
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.1em]">
            <span className="status-dot" /> Designed &amp; built in Croatia
          </p>
        </div>
      </div>
      <Reveal as="p" bare className="footer-mark shell relative select-none" >
        <span aria-hidden="true">
          {"AP13".split("").map((c, i) => (
            <span key={i} className="footer-letter" style={{ ["--li" as string]: i }}>
              {c}
            </span>
          ))}
        </span>
      </Reveal>
    </footer>
  );
}
