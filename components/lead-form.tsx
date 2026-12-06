"use client";

import { PREFILL_EVENT } from "@/lib/contact";
import { CONTACT_EVENT, type ContactInput } from "@/lib/agent/actions";

import type React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, Loader2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

type Data = { name: string; email: string; message: string; topic: string; company: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const validate = (d: Data): Errors => {
  const e: Errors = {};
  if (!d.name.trim()) e.name = "Please add your name.";
  if (!d.email.trim()) e.email = "Please add your email so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "That email doesn't look right.";
  if (!d.message.trim()) e.message = "A sentence or two about the task is enough.";
  return e;
};

export function LeadForm({ compact = false, className }: { compact?: boolean; className?: string }) {
  const uid = useId();
  const [data, setData] = useState<Data>({ name: "", email: "", message: "", topic: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const apply = (topic: string, estimate?: string | null) => {
      if (!topic && !estimate) return;
      const line = [topic && `I'd like to talk about: ${topic}.`, estimate && `My estimate: ${estimate}.`].filter(Boolean).join("\n");
      setData((d) => ({ ...d, topic, message: line }));
    };
    const q = new URLSearchParams(window.location.search);
    apply(q.get("topic") ?? "", q.get("estimate"));
    const onPrefill = (e: Event) => {
      const { topic, estimate } = (e as CustomEvent<{ topic: string; estimate?: string }>).detail;
      apply(topic, estimate);
    };
    // the site's agent drafts the message; the visitor checks it and presses Send
    const onAgent = (e: Event) => {
      const v = (e as CustomEvent<ContactInput>).detail;
      setData((d) => ({
        ...d,
        message: v.message || d.message,
        name: v.name || d.name,
        email: v.email || d.email,
        topic: d.topic || "Via the AP13 agent",
      }));
      setErrors({});
      setState("idle");
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    window.addEventListener(CONTACT_EVENT, onAgent);
    return () => {
      window.removeEventListener(PREFILL_EVENT, onPrefill);
      window.removeEventListener(CONTACT_EVENT, onAgent);
    };
  }, []);

  const set = (key: keyof Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    const first = (["name", "email", "message"] as const).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) return setState("sent");
      setState("error");
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div role="status" className={cn("py-2", className)}>
        <span className="stamp badge badge-ok h-8 px-3 text-[0.8125rem]">
          <Check className="size-3.5" strokeWidth={3} /> Received
        </span>
        <p className="mt-5 font-display text-2xl font-semibold tracking-tight">
          Thanks, {data.name.trim().split(" ")[0]}. I&apos;ll reply within one business day.
        </p>
        <p className="mt-2 text-muted-foreground">
          If it&apos;s urgent, write to{" "}
          <a className="font-medium text-primary underline underline-offset-4" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  const fieldProps = (key: "name" | "email" | "message") => ({
    id: `${uid}-${key}`,
    name: key,
    value: data[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-err` : undefined,
    className: "field",
  });
  const error = (key: "name" | "email" | "message") =>
    errors[key] && (
      <p id={`${uid}-${key}-err`} className="field-error mt-1.5">
        {errors[key]}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className={cn("space-y-5", className)}>
      <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${uid}-name`} className="mb-2 block text-sm font-medium">
            Name
          </label>
          <input {...fieldProps("name")} placeholder="Your name" autoComplete="name" />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="mb-2 block text-sm font-medium">
            Work email
          </label>
          <input {...fieldProps("email")} type="email" inputMode="email" placeholder="you@company.com" autoComplete="email" />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="mb-2 block text-sm font-medium">
          Which task eats your team&apos;s week?
        </label>
        <textarea
          {...fieldProps("message")}
          rows={compact ? 4 : 6}
          placeholder="e.g. We copy order details from emails into our ERP, about 10 hours a week."
        />
        {error("message")}
      </div>
      {/* honeypot: real people never see or fill this */}
      <input
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        name="company"
        className="hidden"
        value={data.company}
        onChange={set("company")}
      />
      {state === "error" && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-[var(--danger)]/40 bg-[var(--danger)]/10 p-4 text-[0.9375rem]">
          <TriangleAlert className="mt-0.5 size-4 flex-shrink-0 text-[var(--danger)] dark:text-[#ff9c9f]" />
          <p>
            That didn&apos;t go through. Try again, or email{" "}
            <a className="font-semibold underline underline-offset-4" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>{" "}
            directly.
          </p>
        </div>
      )}
      <div className="flex flex-col gap-x-5 gap-y-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={state === "sending"} className="w-full sm:w-auto">
          {state === "sending" ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send it to Luka <ArrowRight />
            </>
          )}
        </Button>
        <p className="text-sm text-muted-foreground">I reply within one business day. No newsletter.</p>
      </div>
    </form>
  );
}
