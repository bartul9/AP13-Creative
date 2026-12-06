"use client";

/** What the agent can do to the page. Each action is a window event that the page's own components listen to. */
export const ESTIMATE_EVENT = "ap13:agent-estimate";
export const CONTACT_EVENT = "ap13:agent-contact";

export type EstimateInput = { people: number; hours: number; rate: number };
export type ContactInput = { message: string; name?: string; email?: string; company?: string };

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll to a section and run a scan of light over it, so the visitor sees what the agent means. */
export function spotlight(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => {
    const r = el.getBoundingClientRect();
    const h = Math.min(r.height, window.innerHeight * 0.9);
    const lit = document.createElement("div");
    lit.className = "agent-lit";
    lit.setAttribute("aria-hidden", "true");
    lit.style.top = `${r.top + window.scrollY}px`;
    lit.style.left = `${Math.max(8, r.left)}px`;
    lit.style.width = `${Math.min(r.width, window.innerWidth - 16)}px`;
    lit.style.height = `${h}px`;
    document.body.appendChild(lit);
    window.setTimeout(() => lit.remove(), 3400);
  }, reduced() ? 0 : 650);
}

export function setEstimate(v: EstimateInput) {
  window.dispatchEvent(new CustomEvent<EstimateInput>(ESTIMATE_EVENT, { detail: v }));
  spotlight("estimate");
}

export function prepareContact(v: ContactInput) {
  window.dispatchEvent(new CustomEvent<ContactInput>(CONTACT_EVENT, { detail: v }));
  spotlight("contact");
}
