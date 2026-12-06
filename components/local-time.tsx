"use client";

import { useEffect, useState } from "react";
import { AVAILABILITY } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zagreb" });

/** Luka's local time in Split, plus availability when it is set. */
export function LocalTime({ className }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <dl className={cn("grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6", className)}>
      <div>
        <dt className="label">Local time</dt>
        <dd className="mt-2 flex items-center gap-2 text-[0.9375rem]">
          <span className="status-dot" />
          <span className="tabular-nums">{now ?? "--:--"}</span> in Split
        </dd>
      </div>
      <div>
        <dt className="label">Replies</dt>
        <dd className="mt-2 text-[0.9375rem]">{AVAILABILITY || "Within one business day"}</dd>
      </div>
    </dl>
  );
}
