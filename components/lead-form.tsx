"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-[16px] text-foreground placeholder:text-foreground/45 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30";

export function LeadForm({ compact = false, className }: { compact?: boolean; className?: string }) {
  const [data, setData] = useState({ name: "", email: "", message: "", topic: "", company: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const topic = q.get("topic") ?? "";
    const estimate = q.get("estimate");
    if (topic || estimate) {
      setData((d) => ({
        ...d,
        topic,
        message:
          d.message ||
          [topic && `I'd like to talk about: ${topic}.`, estimate && `My estimate: ${estimate}.`]
            .filter(Boolean)
            .join("\n"),
      }));
    }
  }, []);

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Project inquiry from ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) return setState("sent");
      if (res.status === 503) {
        setState("idle");
        return mailtoFallback();
      }
      setState("error");
    } catch {
      setState("idle");
      mailtoFallback();
    }
  };

  if (state === "sent") {
    return (
      <div className={cn("p-2", className)}>
        <span className="approved-stamp inline-flex items-center gap-1.5 rounded-full border border-[#28c840]/50 bg-[#28c840]/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1f9d55]">
          <Check className="size-3.5" /> Received
        </span>
        <p className="mt-5 text-lg font-semibold">Thanks, {data.name.split(" ")[0]}. I&apos;ll reply within one business day.</p>
        <p className="mt-2 text-[15px] text-muted-foreground">If it&apos;s urgent, write to {EMAIL}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={cn("space-y-4", className)}>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <label className="block space-y-1.5">
          <span className="label-caps">Name</span>
          <input required className={field} value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block space-y-1.5">
          <span className="label-caps">Work email</span>
          <input required type="email" className={field} value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="you@company.com" autoComplete="email" />
        </label>
      </div>
      <label className="block space-y-1.5">
        <span className="label-caps">Which task eats your team&apos;s week?</span>
        <textarea
          required
          rows={compact ? 3 : 6}
          className={field}
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
          placeholder="e.g. We copy order details from emails into our ERP, about 10 hours a week."
        />
      </label>
      <input
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        value={data.company}
        onChange={(e) => setData({ ...data, company: e.target.value })}
      />
      <Button type="submit" size="lg" disabled={state === "sending"} className="w-full sm:w-auto">
        {state === "sending" ? "Sending…" : "Send it to Luka"} <ArrowRight className="size-4" />
      </Button>
      {state === "error" && (
        <p className="text-[14px] text-destructive">
          That didn&apos;t go through. Please email {EMAIL} directly.
        </p>
      )}
    </form>
  );
}
