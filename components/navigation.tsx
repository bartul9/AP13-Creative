"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AVAILABILITY, BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";

const navItems = [
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#pilot", label: "Pilot" },
  { href: "/about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled || open ? "border-ink bg-paper" : "border-transparent bg-paper/0",
        )}
      >
        <div className="section-shell flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Image
              src="/ap13-cyber-mark.png"
              alt="AP13"
              width={40}
              height={40}
              className="size-9 rounded-[3px] object-cover"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-tight text-ink">AP13</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2">
                AI integrations
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 text-[14px] font-medium text-ink transition-colors hover:bg-paper-2",
                    active && "underline decoration-2 underline-offset-[6px]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            {AVAILABILITY && (
              <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-2 lg:flex">
                <span className="size-2 bg-[#1f9d55]" />
                {AVAILABILITY}
              </span>
            )}
            <Button asChild size="sm">
              <Link href={BOOKING_URL} {...bookingProps}>
                Book a call <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex size-11 items-center justify-center border border-ink text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 bg-paper transition-opacity duration-300 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="section-shell flex h-full flex-col pb-8 pt-4">
          <nav className="flex flex-col">
            {[...navItems, { href: "/contact", label: "Contact" }].map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-rule py-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink"
              >
                <span>
                  <span className="mr-3 font-mono text-[12px] text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="size-5 text-ink-2" />
              </Link>
            ))}
          </nav>
          <div className="mt-auto">
            {AVAILABILITY && (
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-2">{AVAILABILITY}</p>
            )}
            <Button asChild size="lg" className="w-full">
              <Link href={BOOKING_URL} {...bookingProps} onClick={() => setOpen(false)}>
                Book a 30-minute call <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
