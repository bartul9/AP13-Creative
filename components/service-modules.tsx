"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Building2, Check } from "lucide-react";
import { aiServices } from "@/lib/ai-content";
import { prefillContact } from "@/lib/contact";
import { cn } from "@/lib/utils";

const TOOLS = ["Email", "CRM", "ERP", "Helpdesk", "Docs", "Slack"];
const LEFT = ["integrations", "automation", "knowledge"];
const RIGHT = ["assistants", "products", "strategy"];
const byId = (id: string) => aiServices.find((s) => s.id === id)!;

/**
 * Services as modules: each one plugs into the client's business on its own.
 * Switch a module on and it connects to the core; the selection becomes the
 * starting point for a conversation.
 */
export function ServiceModules() {
  const [on, setOn] = useState<string[]>(["integrations", "automation", "knowledge"]);
  const [focus, setFocus] = useState("integrations");
  const [paths, setPaths] = useState<Record<string, string>>({});
  const [box, setBox] = useState({ w: 0, h: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const nodes = useRef<Record<string, HTMLElement | null>>({});

  const measure = useCallback(() => {
    const el = wrap.current;
    const c = core.current?.getBoundingClientRect();
    if (!el || !c) return;
    const o = el.getBoundingClientRect();
    setBox({ w: o.width, h: o.height });
    const next: Record<string, string> = {};
    for (const id of [...LEFT, ...RIGHT]) {
      const r = nodes.current[id]?.getBoundingClientRect();
      if (!r) continue;
      const left = LEFT.includes(id);
      const x1 = (left ? r.right : r.left) - o.left;
      const y1 = r.top + r.height / 2 - o.top;
      const x2 = (left ? c.left : c.right) - o.left;
      const y2 = c.top + c.height / 2 - o.top + (y1 - (c.top + c.height / 2 - o.top)) * 0.35;
      const dx = (x2 - x1) / 2;
      next[id] = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
    }
    setPaths(next);
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [measure]);

  const toggle = (id: string) => {
    setFocus(id);
    setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  };

  const s = byId(focus);
  const picked = aiServices.filter((m) => on.includes(m.id));

  const module = (id: string) => {
    const m = byId(id);
    const Icon = m.icon;
    const active = on.includes(id);
    return (
      <button
        key={id}
        ref={(el) => {
          nodes.current[id] = el;
        }}
        type="button"
        role="switch"
        aria-checked={active}
        onClick={() => toggle(id)}
        onMouseEnter={() => setFocus(id)}
        onFocus={() => setFocus(id)}
        className={cn("mod", active && "is-on", focus === id && "is-focus")}
      >
        <span className="mod-ico">
          <Icon className="size-[1.125rem]" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="mod-title">{m.title}</span>
          <span className="mod-line">{m.line}</span>
        </span>
        <span aria-hidden className="mod-switch">
          <i />
        </span>
      </button>
    );
  };

  return (
    <div className="mods">
      <div ref={wrap} className="mods-canvas relative">
        <svg aria-hidden className="mods-wires pointer-events-none absolute inset-0 overflow-visible" width={box.w} height={box.h}>
          <defs>
            <linearGradient id="mods-live" x1="0" x2="1">
              <stop offset="0" stopColor="#22d3ea" />
              <stop offset="1" stopColor="#3f7bff" />
            </linearGradient>
          </defs>
          {Object.entries(paths).map(([id, d]) => (
            <path key={id} d={d} className={cn("mods-wire", on.includes(id) && "is-on")} />
          ))}
          {Object.entries(paths).map(([id, d], i) =>
            on.includes(id) ? (
              <circle key={`${id}-dot`} r="3.5" className="mods-dot">
                <animateMotion dur="2.8s" begin={`${i * 0.45}s`} repeatCount="indefinite" path={d} />
              </circle>
            ) : null,
          )}
        </svg>

        <div className="mods-grid relative">
          <div className="mods-col">{LEFT.map(module)}</div>

          <div ref={core} className="mods-core">
            <span className="mods-core-ico">
              <Building2 className="size-5" strokeWidth={1.75} />
            </span>
            <p className="mt-3 text-lg font-semibold tracking-tight">Your business</p>
            <p className="mt-1 text-sm text-faint">The tools you already run</p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {TOOLS.map((t) => (
                <span key={t} className="mods-tool">
                  {t}
                </span>
              ))}
            </div>
            <div className="mods-core-foot">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-faint">
                <span className="text-primary">{on.length}</span> of 6 modules on
              </span>
              <a
                href="#contact"
                onClick={() => prefillContact(picked.length ? picked.map((p) => p.title).join(", ") : "Not sure yet")}
                className={cn("mods-cta", !on.length && "is-off")}
              >
                Start with these <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="mods-col">{RIGHT.map(module)}</div>
        </div>
      </div>

      <div key={s.id} className="mods-detail">
        <div>
          <p className="mods-kicker">{on.includes(s.id) ? "Module on" : "Module off · click to add"}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-[1.75rem]">{s.title}</h3>
          <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">{s.plain}</p>
        </div>
        <ul className="grid content-start gap-x-8 gap-y-3 sm:grid-cols-2">
          {s.deliverables.map((d, i) => (
            <li key={d} className="mods-deliv" style={{ "--i": i } as React.CSSProperties}>
              <span className="mods-tick">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
