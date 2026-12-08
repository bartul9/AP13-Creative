"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AVAILABILITY, BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#services", label: "Services" },
  { href: "/#pilot", label: "How it works" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#work", label: "Work" },
  { href: "/#software", label: "Software" },
  { href: "/#about", label: "About" },
  { href: "/#pricing", label: "Packages" },
];

const booking = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // glass bar appears once the page moves; scroll-spy marks the section under the middle of the screen
  useEffect(() => {
    const els = navItems
      .filter((n) => n.href.includes("#"))
      .map((n) => document.getElementById(n.href.split("#")[1]))
      .filter((el): el is HTMLElement => !!el);
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.45;
      let current = "";
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = el.id;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header data-scrolled={scrolled || open ? "" : undefined} className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-e3"
      >
        Skip to content
      </a>
      <div className="nav-bar nav-main relative mx-auto backdrop-blur-xl backdrop-saturate-150 flex h-[3.75rem] max-w-[1300px] items-center justify-between overflow-hidden rounded-2xl pl-3 pr-2.5 sm:pl-4">
        <Link href="/" className="flex items-center gap-3 rounded-lg" aria-label="AP13 home">
          <Image
            src="/ap13-mark.png"
            alt=""
            width={72}
            height={72}
            className="size-9 rounded-[0.625rem] object-cover shadow-e2"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[0.9375rem] font-semibold tracking-tight">AP13</span>
            <span className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-faint">AI studio</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = item.href === `/#${section}` || item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition-colors duration-150",
                  active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {AVAILABILITY && (
            <span className="mr-2 hidden items-center gap-2 text-sm font-medium text-muted-foreground xl:flex">
              <span className="status-dot" /> {AVAILABILITY}
            </span>
          )}
          <Button asChild size="sm" className="hidden h-10 px-4 sm:inline-flex">
            <Link href={BOOKING_URL} {...booking}>
              Book a call
              <ArrowRight />
            </Link>
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-10 items-center justify-center rounded-[0.625rem] border border-line bg-card text-foreground shadow-e1 lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <span aria-hidden="true" className="nav-progress absolute inset-x-0 bottom-0 h-0.5" />
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "nav-bar mx-auto mt-2 !bg-card max-w-[1300px] origin-top overflow-hidden rounded-2xl transition-[opacity,transform,visibility] duration-200 ease-out lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col p-2">
          {[...navItems, { href: "/#faq", label: "FAQ" }, { href: "/#contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex min-h-12 items-center justify-between rounded-xl px-4 text-[1.0625rem] font-medium",
                item.href === `/#${section}` || item.href === pathname ? "bg-secondary text-foreground" : "text-foreground/90 active:bg-secondary",
              )}
            >
              {item.label}
              <ArrowRight className="size-4 text-faint" />
            </Link>
          ))}
          <Button asChild size="lg" className="m-2 mt-3">
            <Link href={BOOKING_URL} {...booking} onClick={() => setOpen(false)}>
              Book a free 30-minute call
              <ArrowRight />
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
