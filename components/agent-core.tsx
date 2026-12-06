"use client";

import { useEffect, useRef } from "react";

const N = 180; // points on the sphere
const LINK = 0.38; // link points closer than this (unit sphere)
const FRAME = 1000 / 30;

/**
 * The agent's "mind": a slowly turning sphere of linked points. It leans a
 * little toward the visitor's pointer, and each time `pulse` changes a wave
 * runs over it while it thinks. Runs only while visible; one still frame
 * under reduced motion.
 */
export function AgentCore({ pulse, busy, points = N }: { pulse: number; busy: boolean; points?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ pulseAt: -10, busy: false });

  useEffect(() => {
    state.current.pulseAt = performance.now() / 1000;
  }, [pulse]);
  useEffect(() => {
    state.current.busy = busy;
  }, [busy]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // fibonacci sphere + neighbour pairs, computed once
    const count = points;
    const link = LINK * Math.sqrt(N / count);
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }
    const pairs: [number, number][] = [];
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++) {
        const [a, b, d] = [pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2]];
        if (a * a + b * b + d * d < link * link) pairs.push([i, j]);
      }

    let w = 0;
    let h = 0;
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = c.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    // pointer lean (eased), only while the hero is on screen
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      lean.tx = Math.max(-1, Math.min(1, dx * 2)) * 0.5;
      lean.ty = Math.max(-1, Math.min(1, dy * 2)) * 0.4;
    };

    const proj = new Float32Array(count * 3);
    let raf = 0;
    let last = 0;
    let rot = 0;
    let visible = false;

    const draw = (now: number) => {
      const t = now / 1000;
      const s = state.current;
      const since = t - s.pulseAt;
      const wave = since >= 0 && since < 2.2 ? Math.exp(-since * 1.6) : 0;
      lean.x += (lean.tx - lean.x) * 0.06;
      lean.y += (lean.ty - lean.y) * 0.06;
      const ry = rot + lean.x;
      const rx = 0.35 + lean.y;
      const [cy, sy, cx, sx] = [Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx)];
      const R = Math.min(w, h) * 0.38;
      const ox = w / 2;
      const oy = h / 2;

      const dotScale = Math.min(1, R / 60);
      for (let i = 0; i < count; i++) {
        const [x0, y0, z0] = pts[i];
        // a ripple runs from the top of the sphere down while it thinks
        const lat = Math.acos(y0);
        const amp = 1 + wave * 0.16 * Math.sin(lat * 5 - since * 9) + (s.busy ? 0.015 * Math.sin(t * 6 + i) : 0);
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        proj[i * 3] = ox + x1 * R * amp;
        proj[i * 3 + 1] = oy + y2 * R * amp;
        proj[i * 3 + 2] = z2; // -1 back … 1 front
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.8;
      for (const [i, j] of pairs) {
        const z = (proj[i * 3 + 2] + proj[j * 3 + 2]) / 2;
        const a = 0.06 + (z + 1) * 0.16 + wave * 0.25;
        ctx.strokeStyle = `rgba(14, 165, 200, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(proj[i * 3], proj[i * 3 + 1]);
        ctx.lineTo(proj[j * 3], proj[j * 3 + 1]);
        ctx.stroke();
      }
      for (let i = 0; i < count; i++) {
        const z = proj[i * 3 + 2];
        const front = (z + 1) / 2;
        const r = (0.8 + front * 1.8) * Math.max(0.55, dotScale);
        ctx.fillStyle = front > 0.55 ? `rgba(34, 211, 234, ${(0.45 + front * 0.55).toFixed(3)})` : `rgba(63, 123, 255, ${(0.25 + front * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(proj[i * 3], proj[i * 3 + 1], r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      rot += dt * (state.current.busy ? 0.55 : 0.22);
      draw(now);
    };
    const start = () => {
      if (raf || reduced) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onMove, { passive: true });
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("pointermove", onMove);
    };

    draw(performance.now());
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(c);
    const onVis = () => (visible && !document.hidden ? start() : stop());
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => {
      size();
      draw(performance.now());
    });
    ro.observe(c);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [points]);

  return <canvas ref={canvas} aria-hidden className="agent-core" />;
}
