"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number; p: number };
type Pulse = { a: number; b: number; t: number; speed: number };

const LINK = 150; // px: nodes closer than this are linked
const CURSOR = 190; // px: cursor reach

/**
 * Site-wide background: a slow neural network. Nodes drift, close ones link up,
 * data pulses run along the links, and the network leans toward the cursor.
 * One fixed canvas behind everything; paused when the tab is hidden; a single
 * still frame under reduced motion.
 */
export function AIBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let last = performance.now();
    let spawn = 0;
    const mouse = { x: -9999, y: -9999, on: false };

    const seed = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(26, Math.min(80, Math.round((w * h) / 21000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: 1 + Math.random() * 1.4,
        p: Math.random() * Math.PI * 2,
      }));
      pulses = [];
    };

    const draw = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      ctx.clearRect(0, 0, w, h);

      // move
      if (!reduced) {
        for (const n of nodes) {
          n.x += n.vx * dt * 0.06;
          n.y += n.vy * dt * 0.06;
          n.p += dt * 0.0015;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;
          if (mouse.on) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d < CURSOR && d > 1) {
              n.x += (dx / d) * 0.12 * (1 - d / CURSOR) * dt * 0.06;
              n.y += (dy / d) * 0.12 * (1 - d / CURSOR) * dt * 0.06;
            }
          }
        }
      }

      // links
      const links: [number, number][] = [];
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            links.push([i, j]);
            ctx.strokeStyle = `rgba(8, 145, 168, ${(1 - d / LINK) * 0.26})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // cursor links
      if (mouse.on) {
        for (const n of nodes) {
          const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (d < CURSOR) {
            ctx.strokeStyle = `rgba(6, 179, 204, ${(1 - d / CURSOR) * 0.5})`;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const near = mouse.on ? Math.max(0, 1 - Math.hypot(mouse.x - n.x, mouse.y - n.y) / CURSOR) : 0;
        const glow = 0.5 + Math.sin(n.p) * 0.15 + near * 0.4;
        ctx.fillStyle = `rgba(8, 145, 168, ${glow})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + near * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // pulses: little packets of data running along links
      if (!reduced) {
        spawn -= dt;
        if (spawn <= 0 && links.length) {
          const [a, b] = links[(Math.random() * links.length) | 0];
          pulses.push(Math.random() < 0.5 ? { a, b, t: 0, speed: 0.0009 + Math.random() * 0.0007 } : { a: b, b: a, t: 0, speed: 0.0009 + Math.random() * 0.0007 });
          spawn = 260 + Math.random() * 380;
        }
        pulses = pulses.filter((p) => p.t < 1);
        for (const p of pulses) {
          p.t += p.speed * dt;
          const a = nodes[p.a];
          const b = nodes[p.b];
          if (!a || !b) continue;
          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          const fade = Math.sin(Math.PI * Math.min(1, p.t));
          const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
          g.addColorStop(0, `rgba(6, 179, 204, ${0.95 * fade})`);
          g.addColorStop(1, "rgba(6, 179, 204, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };

    let resizeId = 0;
    const onResize = () => {
      window.clearTimeout(resizeId);
      resizeId = window.setTimeout(() => {
        // phones fire resize while the URL bar moves; only re-seed on a real change
        if (Math.abs(window.innerWidth - w) > 40 || Math.abs(window.innerHeight - h) > 160) {
          seed();
          if (reduced) draw(performance.now());
        }
      }, 150);
    };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduced) start();
    };

    seed();
    if (reduced) draw(performance.now());
    else start();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    if (finePointer && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="ai-bg">
      <div className="ai-bg-glow" />
      <canvas ref={ref} className="ai-bg-canvas" />
    </div>
  );
}
