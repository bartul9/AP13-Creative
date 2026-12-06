"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, Calculator, ChevronDown, CornerDownRight, PenLine, ScanLine, Sparkles } from "lucide-react";
import { AgentCore } from "@/components/agent-core";
import { prepareContact, setEstimate, spotlight, type ContactInput, type EstimateInput } from "@/lib/agent/actions";
import { cn } from "@/lib/utils";

/** Open the dock from anywhere on the page, optionally asking something straight away. */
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

/** What the agent offers in each part of the page. */
const HINTS: Record<string, { line: string; ask: string }> = {
  services: { line: "Not sure which of these fits? Tell me what eats your week.", ask: "Which service fits a 20-person sales team?" },
  pilot: { line: "I can sketch what your first two weeks would look like.", ask: "What would a pilot measure for our support inbox?" },
  "use-cases": { line: "Want one of these running in your team?", ask: "What could you automate in our order processing?" },
  work: { line: "Ask me about any of these projects.", ask: "Tell me more about the real estate project" },
  safety: { line: "Ask me where your data goes, and who approves what.", ask: "Does our data leave the EU?" },
  about: { line: "Ask me anything about Luka and how we work.", ask: "Who actually builds the project?" },
  pricing: { line: "Tell me your team size and I'll do the maths for you.", ask: "5 people spend 6 hours a week on invoices at €35/h" },
  estimate: { line: "Give me your numbers, I'll fill this in for you.", ask: "8 people, 4 hours a week each, €45/h" },
  faq: { line: "Didn't find your question? Ask me.", ask: "How fast could we start?" },
  contact: { line: "Tell me what you need, I'll write the message for you.", ask: "Write a message: we want AI to answer support emails" },
};
const DEFAULT_HINT = { line: "I'm the AP13 agent. Ask me anything, I'll show you on the page.", ask: "What would you automate first for us?" };

const ACTIONS: Record<string, { icon: typeof ScanLine; label: (i: Record<string, unknown>) => string }> = {
  "tool-show_section": { icon: ScanLine, label: (i) => `Showed you ${SECTION_NAMES[String(i.section)] ?? "the section"}` },
  "tool-set_estimate": {
    icon: Calculator,
    label: (i) => `Filled the calculator: ${i.people} people × ${i.hours} h × €${i.rate}/h`,
  },
  "tool-prepare_message": { icon: PenLine, label: () => "Drafted your message below. Check it and press Send." },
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

type ToolPart = { type: string; toolCallId: string; state: string; input?: Record<string, unknown> };
const isToolPart = (p: UIMessage["parts"][number]): p is UIMessage["parts"][number] & ToolPart => p.type.startsWith("tool-");

/**
 * The site's agent. While the hero is on screen the hero's own agent is the star;
 * once you scroll on, it docks at the bottom of the screen, follows you from
 * section to section with something useful to offer, answers with real AI, and
 * acts on the page: it shows you sections, fills the cost calculator and drafts
 * your message (you still press Send).
 */
export function AgentDock() {
  const [section, setSection] = useState("top");
  const [heroVisible, setHeroVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pulse, setPulse] = useState(0);
  const [recent, setRecent] = useState<string | null>(null); // the last thing it did on the page
  const handled = useRef(new Set<string>());
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef(section);
  sectionRef.current = section;

  const { messages, sendMessage, status, error, clearError } = useChat({
    transport: new DefaultChatTransport({ api: "/api/agent" }),
  });
  const busy = status === "submitted" || status === "streaming";

  // which section the visitor is reading, and whether the hero is still in view
  useEffect(() => {
    // the section crossing a line 40% down the screen is the one being read
    const ids = Object.keys(SECTION_NAMES);
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setSection(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    const hero = document.querySelector(".hf");
    const ho = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0.05 });
    if (hero) ho.observe(hero);
    else setHeroVisible(false);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      ho.disconnect();
    };
  }, []);

  // a small pulse each time it follows you into a new section
  useEffect(() => setPulse((p) => p + 1), [section]);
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
        if (!isToolPart(p) || p.state !== "output-available" || handled.current.has(p.toolCallId)) continue;
        handled.current.add(p.toolCallId);
        const i = p.input ?? {};
        setPulse((x) => x + 1);
        setRecent(ACTIONS[p.type]?.label(i) ?? null);
        // on a phone the conversation covers the page: step aside so the visitor sees what changed
        if (window.innerWidth < 640) window.setTimeout(() => setOpen(false), 1600);
        if (p.type === "tool-show_section") spotlight(String(i.section));
        else if (p.type === "tool-set_estimate") setEstimate(i as unknown as EstimateInput);
        else if (p.type === "tool-prepare_message") prepareContact(i as unknown as ContactInput);
      }
    }
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    if (error) clearError();
    setOpen(true);
    setInput("");
    sendMessage({ text: t }, { body: { section: sectionRef.current } });
  };

  useEffect(() => {
    const on = (e: Event) => {
      const q = (e as CustomEvent<{ ask?: string }>).detail?.ask;
      setOpen(true);
      if (q) ask(q);
      else window.setTimeout(() => inputRef.current?.focus(), 250);
    };
    window.addEventListener(OPEN_AGENT_EVENT, on);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener(OPEN_AGENT_EVENT, on);
      window.removeEventListener("keydown", esc);
    };
  });

  const hint = HINTS[section] ?? DEFAULT_HINT;
  const shown = open || !heroVisible;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className={cn("adock", shown && "is-shown", open && "is-open", busy && "is-busy")} role="region" aria-label="AP13 agent">
      <div className="adock-panel" inert={!open}>
        <div className="adock-panel-in">
        <div className="adock-head">
          <span className="adock-title">
            <span className="adock-live" /> AP13 agent
            <span className="adock-where">· reading {SECTION_NAMES[section] ?? "the page"}</span>
          </span>
          <button type="button" className="adock-min" onClick={() => setOpen(false)} aria-label="Minimise the agent">
            <ChevronDown />
          </button>
        </div>
        <div ref={listRef} className="adock-list" aria-live="polite">
          {messages.length === 0 && (
            <div className="adock-msg is-agent">
              <p>Hi, I&apos;m the AP13 agent, running on real AI. Ask me anything about working with AP13. I&apos;ll point things out on the page, run the numbers in the calculator, or write your message for you.</p>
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
                        <CornerDownRight className="adock-act-arrow" />
                        <Icon />
                        {done ? a.label(p.input ?? {}) : "Working on the page…"}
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
      </div>

      <div className="adock-bar">
        <button type="button" className="adock-orb" onClick={() => setOpen((o) => !o)} aria-label={open ? "Minimise the agent" : "Open the agent"} aria-expanded={open}>
          <AgentCore pulse={pulse} busy={busy} points={64} />
        </button>
        {!open && (
          recent ? (
            <button type="button" key={`r${recent}`} className="adock-hint" onClick={() => { setRecent(null); setOpen(true); }}>
              <span className="adock-hint-line">Done on the page. Tap to keep talking.</span>
              <span className="adock-hint-ask">
                <CornerDownRight /> {recent}
              </span>
            </button>
          ) : (
            <button type="button" key={section} className="adock-hint" onClick={() => ask(hint.ask)}>
              <span className="adock-hint-line">{hint.line}</span>
              <span className="adock-hint-ask">
                <Sparkles /> {hint.ask}
              </span>
            </button>
          )
        )}
        {!open && (
          <button
            type="button"
            className="adock-open"
            onClick={() => {
              setOpen(true);
              window.setTimeout(() => inputRef.current?.focus(), 250);
            }}
          >
            Ask
          </button>
        )}
        <form onSubmit={submit} className="adock-form" hidden={!open}>
          <label htmlFor="adock-input" className="sr-only">
            Ask the AP13 agent
          </label>
          <input
            ref={inputRef}
            id="adock-input"
            value={input}
            onFocus={() => setOpen(true)}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            autoComplete="off"
            placeholder={busy ? "Working…" : "Ask, or tell me what you need"}
          />
          <button type="submit" aria-label="Send" disabled={busy || !input.trim()} className="adock-send">
            <ArrowUp />
          </button>
        </form>
      </div>
    </div>
  );
}
