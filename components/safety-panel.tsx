import { Check, Database, GitBranch, KeyRound, Lock, MousePointer2 } from "lucide-react";
import { safetyPoints, type SafetyPoint } from "@/lib/ai-content";

const ownership = [
  { icon: GitBranch, title: "Your code", text: "In your GitHub from day one, documented." },
  { icon: Database, title: "Your prompts and data", text: "Versioned, handed over and explained." },
  { icon: KeyRound, title: "Your accounts", text: "Keys in your cloud. Switch models without a rewrite." },
];

const handover = [
  ["repo", "github.com/your-company/ai"],
  ["prompts", "v14 · versioned"],
  ["tests", "240 real examples"],
  ["keys", "in your cloud account"],
  ["model", "swap any time"],
];

/**
 * Safety & ownership: four live instruments (data boundary, approval,
 * accuracy, spend cap) and a handover manifest that signs itself over.
 * Pure CSS motion, started when the Reveal wrapper scrolls in.
 */
export function SafetyPanel() {
  return (
    <div className="theme-dark panel-dark sf">
      <div aria-hidden="true" className="panel-glow" />
      <ul className="sf-grid">
        {safetyPoints.map((p, i) => {
          const Icon = p.icon;
          return (
            <li key={p.label} className="sf-cell stagger-item" style={{ ["--si" as string]: i }}>
              <div aria-hidden="true" className="sf-viz">
                <Instrument kind={p.footer} />
              </div>
              <p className="sf-kicker">
                <Icon className="size-3.5" /> {p.label}
              </p>
              <h3 className="mt-2 text-[1.1875rem] font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          );
        })}
      </ul>

      <div className="sf-own">
        <div>
          <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">
            Everything I build <span className="sf-grad">belongs to you.</span>
          </h3>
          <p className="mt-3 text-[0.9375rem] text-muted-foreground">No platform lock-in, no per-seat licence.</p>
          <ul className="mt-8 grid gap-5">
            {ownership.map((o, i) => {
              const Icon = o.icon;
              return (
                <li key={o.title} className="stagger-item flex gap-3.5" style={{ ["--si" as string]: 4 + i }}>
                  <span className="sf-own-ico">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block font-semibold">{o.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] text-muted-foreground">{o.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div aria-hidden="true" className="sf-manifest stagger-item" style={{ ["--si" as string]: 6 }}>
          <div className="sf-manifest-bar">
            <span className="sf-dots">
              <i />
              <i />
              <i />
            </span>
            <span>handover.yml</span>
            <span className="sf-manifest-to">to: your company</span>
          </div>
          <ol className="sf-lines">
            {handover.map(([k, v], i) => (
              <li key={k} style={{ ["--l" as string]: i }}>
                <span className="sf-check">
                  <Check strokeWidth={3.5} />
                </span>
                <span className="sf-key">{k}</span>
                <span className="sf-val">{v}</span>
              </li>
            ))}
          </ol>
          <div className="sf-stamp">
            <Check strokeWidth={3} /> Signed over to you
          </div>
        </div>
      </div>
    </div>
  );
}

function Instrument({ kind }: { kind: SafetyPoint["footer"] }) {
  if (kind === "chips-data") {
    // data moves only inside your boundary
    return (
      <div className="sf-data">
        <span className="sf-data-label">eu-central · your account</span>
        <svg viewBox="0 0 200 92" className="sf-data-svg">
          <path id="sf-loop" d="M30 46 C30 20 70 20 100 46 S170 72 170 46 S130 20 100 46 S30 72 30 46Z" fill="none" stroke="rgba(34,211,234,0.25)" strokeDasharray="3 4" />
          {[0, 1, 2, 3, 4].map((d) => (
            <circle key={d} r="2.6" fill="#22d3ea">
              <animateMotion dur="5s" begin={`${-d}s`} repeatCount="indefinite">
                <mpath href="#sf-loop" />
              </animateMotion>
            </circle>
          ))}
        </svg>
        <span className="sf-lock">
          <Lock className="size-3.5" />
        </span>
        <span className="sf-data-tag">No training</span>
      </div>
    );
  }
  if (kind === "approval") {
    return (
      <div className="sf-appr">
        <div className="sf-appr-card">
          <span className="sf-appr-av">IK</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.625rem] text-faint">Refund · Ivana K.</span>
            <span className="block truncate text-[0.8125rem] font-medium">€240 to card</span>
          </span>
          <span className="sf-appr-state">
            <span className="sf-pending">Pending</span>
            <span className="sf-ok">
              <Check className="size-3" strokeWidth={3} /> Approved
            </span>
          </span>
        </div>
        <MousePointer2 className="sf-cursor" />
      </div>
    );
  }
  if (kind === "accuracy") {
    return (
      <div className="sf-acc">
        <svg viewBox="0 0 64 64" className="sf-ring">
          <defs>
            <linearGradient id="sf-rg" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#22d3ea" />
              <stop offset="1" stopColor="#3f7bff" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle className="sf-ring-fill" cx="32" cy="32" r="26" fill="none" stroke="url(#sf-rg)" strokeWidth="6" strokeLinecap="round" pathLength="100" />
        </svg>
        <span className="sf-acc-num" />
        <div className="sf-tests">
          <span className="sf-tests-label">Your test set</span>
          <span className="sf-cells">
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} className={i === 17 ? "is-ask" : undefined} style={{ ["--c" as string]: i }} />
            ))}
          </span>
        </div>
      </div>
    );
  }
  // spend stays under the cap
  const bars = [34, 52, 41, 63, 48, 70, 57];
  return (
    <div className="sf-cost">
      <span className="sf-cap">
        <span>Cap €100</span>
      </span>
      <div className="sf-bars">
        {bars.map((h, i) => (
          <i key={i} style={{ ["--h" as string]: `${h}%`, ["--b" as string]: i }} />
        ))}
      </div>
      <span className="sf-spent">
        <b>€38</b> this month
      </span>
    </div>
  );
}
