"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, Calculator, ChevronDown, CornerDownRight, PenLine, Play, ScanLine } from "lucide-react";
import { AgentCore } from "@/components/agent-core";
import { heroRun, heroThink, prepareContact, setEstimate, spotlight, type ContactInput, type EstimateInput, type HeroRun } from "@/lib/agent/actions";
import { cn } from "@/lib/utils";

/** Open the agent from anywhere on the page, optionally asking something straight away. */
export const OPEN_AGENT_EVENT = "ap13:agent-open";
export function openAgent(ask?: string) {
  window.dispatchEvent(new CustomEvent<{ ask?: string }>(OPEN_AGENT_EVENT, { detail: { ask } }));
}

const SECTION_NAMES: Record<string, string> = {
  top: "the top",
  services: "Services",
  pilot: "The pilot",
  "use-cases": "Use cases",
  work: "Work",
  safety: "Safety",
  about: "About",
  pricing: "Packages",
  estimate: "the cost calculator",
  faq: "FAQ",
  contact: "Contact",
};

/** What the agent offers in each part of the page, as the input's placeholder. */
const HINTS: Record<string, string> = {
  top: "Ask anything, or give me a task",
  services: "Tell me what eats your week",
  pilot: "Ask what your first two weeks look like",
  "use-cases": "Tell me a task, I'll say if AI fits",
  work: "Ask about any of these projects",
  safety: "Ask where your data goes",
  about: "Ask anything about Luka",
  pricing: "Tell me your team size, I'll do the maths",
  estimate: "Give me your numbers",
  faq: "Didn't find your question? Ask me",
  contact: "Tell me what you need, I'll write it",
};

const ACTIONS: Record<string, { icon: typeof ScanLine; busy: string; done: (i: Record<string, unknown>) => string }> = {
  "tool-run_task": { icon: Play, busy: "Working on it in the live demo…", done: () => "Done. Your result waits in the demo for your Approve" },
  "tool-show_section": { icon: ScanLine, busy: "Finding it on the page…", done: (i) => `Showed you ${SECTION_NAMES[String(i.section)] ?? "the section"}` },
  "tool-set_estimate": { icon: Calculator, busy: "Filling the calculator…", done: (i) => `Filled the calculator: ${i.people} people × ${i.hours} h × €${i.rate}/h` },
  "tool-prepare_message": { icon: PenLine, busy: "Writing your message…", done: () => "Drafted your message in the form. Check it and press Send" },
};

/** **bold**, lists and links; elements only, never HTML */
const TOKEN = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+\w)/g;
function inline(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part.replace(/^https?:\/\/(www\.)?/, "")}</a>;
    if (part.includes("@")) return <a key={i} href={`mailto:${part}`}>{part}</a>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
function formatted(text: string): ReactNode {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`l${out.length}`}>{list.map((li, i) => <li key={i}>{inline(li)}</li>)}</ul>);
    list = [];
  };
  for (const raw of text.split("\n")) {
    const m = /^\s*(?:[-•*]|\d+[.)])\s+(.*)$/.exec(raw);
    if (m) {
      list.push(m[1]!);
      continue;
    }
    flush();
    if (raw.trim()) out.push(<p key={`p${out.length}`}>{inline(raw)}</p>);
  }
  flush();
  return out;
}

type ToolPart = { type: string; toolCallId: string; state: string; input?: Record<string, unknown>; output?: unknown };
const isToolPart = (p: UIMessage["parts"][number]): p is UIMessage["parts"][number] & ToolPart => p.type.startsWith("tool-");

const MARGIN = 16;
const SPRING = "cubic-bezier(0.22, 1.12, 0.36, 1)";

/**
 * The site's agent, one bar for the whole page. It starts as the hero's input,
 * where visitors ask questions or hand it real work (which then runs in the hero
 * demo). Scroll past the hero and the same bar glides down and docks at the
 * bottom of the screen, follows you from section to section, answers with real
 * AI and acts on the page: it shows you sections, fills the cost calculator and
 * drafts your message (you still press Send).
 */
export function AgentDock() {
  const [mode, setMode] = useState<"hero" | "dock">("hero");
  const [ready, setReady] = useState(false);
  const [section, setSection] = useState("top");
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pulse, setPulse] = useState(0);
  const [recent, setRecent] = useState<string | null>(null);
  const handled = useRef(new Set<string>());
  const wrap = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef(section);
  sectionRef.current = section;
  const modeRef = useRef(mode);

  const { messages, sendMessage, status, error, clearError } = useChat({
    transport: new DefaultChatTransport({ api: "/api/agent" }),
  });
  const busy = status === "submitted" || status === "streaming";

  // where the bar sits: in the hero while the page is at the top, docked at the bottom
  // as soon as the visitor starts scrolling (with a little hysteresis so it never flickers)
  const place = useCallback((animate: boolean) => {
    const el = wrap.current;
    if (!el) return;
    const slot = document.querySelector<HTMLElement>("[data-agent-slot]");
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const h = el.querySelector<HTMLElement>(".adock-bar")?.offsetHeight ?? 60;
    const r = slot?.getBoundingClientRect();
    const y = window.scrollY;
    const slotVisible = !!r && r.width > 0 && r.top > 80 && r.bottom < vh - MARGIN;
    const inHero = slotVisible && (modeRef.current === "hero" ? y < 40 : y < 8);
    const next = inHero ? "hero" : "dock";
    const width = inHero ? r!.width : Math.min(640, vw - 24);
    const left = inHero ? r!.left : (vw - width) / 2;
    const top = inHero ? r!.top : vh - h - MARGIN;
    el.classList.toggle("is-up", !inHero || vh - (r!.top + h) < 320);

    const from = el.getBoundingClientRect();
    el.style.top = `${top}px`;
    el.style.left = `${left}px`;
    el.style.width = `${width}px`;
    if (next === modeRef.current) return;
    modeRef.current = next;
    setMode(next);
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // glide from where it was: position by transform (smooth on the GPU), width alongside
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      [
        { transform: `translate(${from.left - left}px, ${from.top - top}px)`, width: `${from.width}px` },
        { transform: `translate(${(from.left - left) * 0.04}px, ${(from.top - top) * 0.04}px)`, width: `${width}px`, offset: 0.7 },
        { transform: "translate(0, 0)", width: `${width}px` },
      ],
      { duration: 820, easing: SPRING },
    );
    el.querySelector(".adock-bar")?.animate(
      [{ boxShadow: "0 0 0 0 rgba(34,211,234,0)" }, { boxShadow: "0 0 0 10px rgba(34,211,234,0.14), 0 30px 60px -20px rgba(10,127,153,0.6)", offset: 0.45 }, { boxShadow: "0 0 0 0 rgba(34,211,234,0)" }],
      { duration: 900, easing: "ease-out" },
    );
  }, []);

  useLayoutEffect(() => {
    place(false);
    const t = window.setTimeout(() => setReady(true), 700);
    let raf = 0;
    const frame = () => {
      raf = 0;
      place(true);
      // the section crossing a line 40% down the screen is the one being read
      const line = window.innerHeight * 0.4;
      let current = "top";
      for (const id of Object.keys(SECTION_NAMES)) {
        const s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top <= line) current = id;
      }
      setSection(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    frame();
    // the hero lays itself out after fonts and its intro animation: follow it
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [place]);

  // a small pulse each time it follows you into a new section
  useEffect(() => setPulse((p) => p + 1), [section, mode]);
  useEffect(() => {
    if (!recent) return;
    const t = window.setTimeout(() => setRecent(null), 9000);
    return () => window.clearTimeout(t);
  }, [recent]);

  // carry out the agent's page actions once each
  useEffect(() => {
    for (const m of messages) {
      if (m.role !== "assistant") continue;
      for (const p of m.parts) {
        if (!isToolPart(p)) continue;
        const i = p.input ?? {};
        if (p.type === "tool-run_task" && p.state === "input-available" && !handled.current.has(`t${p.toolCallId}`)) {
          handled.current.add(`t${p.toolCallId}`);
          heroThink(String(i.task ?? ""));
          // the work happens in the hero demo: get out of its way
          setOpen(false);
        }
        const finished = p.state === "output-available" || p.state === "output-error";
        if (!finished || handled.current.has(p.toolCallId)) continue;
        handled.current.add(p.toolCallId);
        setPulse((x) => x + 1);
        if (p.state === "output-available") setRecent(ACTIONS[p.type]?.done(i) ?? null);
        if (p.type === "tool-run_task") heroRun(String(i.task ?? ""), p.state === "output-available" ? (p.output as HeroRun) : null);
        else if (p.type === "tool-show_section") spotlight(String(i.section));
        else if (p.type === "tool-set_estimate") setEstimate(i as unknown as EstimateInput);
        else if (p.type === "tool-prepare_message") prepareContact(i as unknown as ContactInput);
        // on a phone the conversation covers the page: step aside so the visitor sees what changed
        if (window.innerWidth < 640 && p.type !== "tool-run_task") window.setTimeout(() => setOpen(false), 1600);
      }
    }
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status, open]);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    if (error) clearError();
    setRecent(null);
    setOpen(true);
    setInput("");
    sendMessage({ text: t }, { body: { section: modeRef.current === "hero" ? "top" : sectionRef.current } });
  };

  useEffect(() => {
    const on = (e: Event) => {
      const q = (e as CustomEvent<{ ask?: string }>).detail?.ask;
      setOpen(true);
      if (q) ask(q);
      else window.setTimeout(() => inputRef.current?.focus(), 200);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener(OPEN_AGENT_EVENT, on);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener(OPEN_AGENT_EVENT, on);
      window.removeEventListener("keydown", esc);
    };
  });

  // close when the visitor clicks elsewhere on the page
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", away);
    return () => window.removeEventListener("pointerdown", away);
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };
  const placeholder = busy ? "Working…" : recent ? recent : (HINTS[mode === "hero" ? "top" : section] ?? HINTS.top!);

  return (
    <div
      ref={wrap}
      className={cn("adock", `is-${mode}`, ready && "is-ready", open && "is-open", busy && "is-busy")}
      role="region"
      aria-label="AP13 agent"
    >
      <div className="adock-panel" inert={!open}>
        <div className="adock-head">
          <span className="adock-title">
            <span className="adock-live" /> AP13 agent · live AI
            <span className="adock-where">{mode === "dock" ? ` · ${SECTION_NAMES[section] ?? "the page"}` : ""}</span>
          </span>
          <button type="button" className="adock-min" onClick={() => setOpen(false)} aria-label="Minimise the agent">
            <ChevronDown />
          </button>
        </div>
        <div ref={listRef} className="adock-list" aria-live="polite">
          {messages.length === 0 && (
            <div className="adock-msg is-agent">
              <p>
                Hi, I&apos;m the AP13 agent, running on real AI. Ask me anything about working with AP13, or hand me a real task and watch me do it in the demo. I can also show you things on the page, run your numbers in the calculator and write your message.
              </p>
            </div>
          )}
          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="adock-msg is-user">
                {m.parts.map((p) => (p.type === "text" ? p.text : "")).join("")}
              </div>
            ) : (
              <div key={m.id} className="adock-msg is-agent">
                {m.parts.map((p, i) => {
                  if (p.type === "text") return <Fragment key={i}>{formatted(p.text)}</Fragment>;
                  if (isToolPart(p) && ACTIONS[p.type]) {
                    const a = ACTIONS[p.type]!;
                    const Icon = a.icon;
                    const done = p.state === "output-available";
                    return (
                      <span key={i} className={cn("adock-act", done && "is-done")}>
                        {done ? <CornerDownRight className="adock-act-arrow" /> : <span className="adock-act-spin" />}
                        <Icon />
                        {done ? a.done(p.input ?? {}) : a.busy}
                      </span>
                    );
                  }
                  return null;
                })}
              </div>
            ),
          )}
          {status === "submitted" && (
            <div className="adock-msg is-agent adock-think" aria-label="Thinking">
              <i />
              <i />
              <i />
            </div>
          )}
          {error && <p className="adock-err">The live agent is offline right now. Write to Luka at projects@ap13.dev.</p>}
        </div>
      </div>

      <form onSubmit={submit} className="adock-bar">
        <button
          type="button"
          className="adock-orb"
          onClick={() => {
            setOpen((o) => !o);
            inputRef.current?.focus();
          }}
          aria-label={open ? "Minimise the agent" : "Open the agent"}
          aria-expanded={open}
        >
          <AgentCore pulse={pulse} busy={busy} points={64} />
        </button>
        <label htmlFor="adock-input" className="sr-only">
          Ask the AP13 agent
        </label>
        <span className="adock-field">
          <input
            ref={inputRef}
            id="adock-input"
            value={input}
            onFocus={() => messages.length > 0 && setOpen(true)}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            autoComplete="off"
            className="adock-input"
          />
          {!input && (
            <span key={placeholder} className="adock-ph" aria-hidden="true">
              {placeholder}
            </span>
          )}
        </span>
        <button type="submit" aria-label="Send" disabled={busy || !input.trim()} className="adock-send">
          <ArrowUp />
        </button>
      </form>
    </div>
  );
}
