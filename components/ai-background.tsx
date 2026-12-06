"use client";

import { useEffect, useRef } from "react";

type Signal = { row: number; u: number; speed: number; len: number };
type Mote = { x: number; y: number; vy: number; r: number; p: number };

/**
 * Site-wide background: the "signal field". A wide surface of light runs to a
 * glowing horizon and breathes like a waveform; bright signals race along its
 * contour lines, the field lifts under the cursor and flows as the page scrolls.
 * Data motes rise above the horizon. One fixed canvas behind everything, paused
 * when the tab is hidden, a single still frame under reduced motion.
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

    const Z_NEAR = 1;
    const Z_FAR = 9;
    const CAM = 0.95; // camera height above the surface

    let w = 0;
    let h = 0;
    let rows = 0;
    let cols = 0;
    let horizon = 0;
    let focal = 0;
    let xs = new Float32Array(0);
    let ys = new Float32Array(0);
    let hs = new Float32Array(0);
    let signals: Signal[] = [];
    let motes: Mote[] = [];
    let raf = 0;
    let last = performance.now();
    let t = 0;
    let spawn = 600;
    let scrollPhase = window.scrollY * 0.0016;
    let scrollTarget = scrollPhase;
    const mouse = { x: -9999, y: -9999, on: false, k: 0 };

    const seed = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 768;
      rows = small ? 22 : 34;
      cols = small ? 44 : Math.round(Math.min(96, Math.max(60, w / 18)));
      horizon = h * (small ? 0.48 : 0.4);
      focal = h * 0.5;
      xs = new Float32Array(rows * cols);
      ys = new Float32Array(rows * cols);
      hs = new Float32Array(rows * cols);
      signals = [];
      const count = small ? 18 : 42;
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * horizon,
        vy: 0.004 + Math.random() * 0.01,
        r: 0.6 + Math.random() * 1.2,
        p: Math.random() * Math.PI * 2,
      }));
    };

    const height = (u: number, z: number, tt: number) =>
      0.32 * Math.sin(u * 3.1 + tt * 0.55 + z * 0.62) +
      0.2 * Math.sin(z * 1.05 - tt * 0.7 + u * 1.9) +
      0.08 * Math.sin(u * 7.3 + z * 1.9 + tt * 1.25);

    const project = (tt: number) => {
      const sigma2 = 2 * 140 * 140;
      for (let r = 0; r < rows; r++) {
        const f = r / (rows - 1);
        const z = Z_NEAR + (Z_FAR - Z_NEAR) * f;
        const spread = w * (0.62 + 0.55 * (1 - f)); // rows widen as they come closer
        const scale = focal / z;
        for (let c = 0; c < cols; c++) {
          const u = (c / (cols - 1)) * 2 - 1;
          const i = r * cols + c;
          let y = height(u, z, tt);
          const sx = w / 2 + u * spread;
          let sy = horizon + (CAM - y) * scale;
          if (mouse.k > 0.001) {
            const dx = sx - mouse.x;
            const dy = sy - mouse.y;
            const lift = Math.exp(-(dx * dx + dy * dy) / sigma2) * 0.55 * mouse.k;
            y += lift;
            sy -= lift * scale;
          }
          xs[i] = sx;
          ys[i] = sy;
          hs[i] = y;
        }
      }
    };

    const rowGradient = (alpha: number) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, `rgba(6, 179, 204, ${alpha * 0.55})`);
      g.addColorStop(0.35, `rgba(8, 145, 168, ${alpha})`);
      g.addColorStop(0.68, `rgba(63, 123, 255, ${alpha * 0.85})`);
      g.addColorStop(1, `rgba(139, 107, 255, ${alpha * 0.55})`);
      return g;
    };

    const draw = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (!reduced) {
        t += dt * 0.001;
        scrollPhase += (scrollTarget - scrollPhase) * Math.min(1, dt * 0.004);
        mouse.k += ((mouse.on ? 1 : 0) - mouse.k) * Math.min(1, dt * 0.004);
      }
      const tt = t + scrollPhase;
      ctx.clearRect(0, 0, w, h);

      // horizon haze
      const haze = ctx.createLinearGradient(0, horizon - 90, 0, horizon + 140);
      haze.addColorStop(0, "rgba(34, 211, 234, 0)");
      haze.addColorStop(0.45, "rgba(34, 211, 234, 0.10)");
      haze.addColorStop(1, "rgba(34, 211, 234, 0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, horizon - 90, w, 230);

      project(tt);

      // contour lines, far to near
      ctx.lineJoin = "round";
      for (let r = rows - 1; r >= 0; r--) {
        const f = r / (rows - 1);
        const near = 1 - f;
        const alpha = 0.07 + 0.4 * Math.pow(near, 1.1) * Math.min(1, f * 6 + 0.3);
        ctx.strokeStyle = rowGradient(alpha);
        ctx.lineWidth = 0.6 + near * 0.9;
        ctx.beginPath();
        const base = r * cols;
        ctx.moveTo(xs[base], ys[base]);
        for (let c = 1; c < cols; c++) ctx.lineTo(xs[base + c], ys[base + c]);
        ctx.stroke();
      }

      // a sparse set of depth lines turns the contours into a wire terrain
      for (let c = 0; c < cols; c += 4) {
        const u = Math.abs((c / (cols - 1)) * 2 - 1);
        const g = ctx.createLinearGradient(0, horizon, 0, h);
        g.addColorStop(0, "rgba(8, 145, 168, 0)");
        g.addColorStop(1, `rgba(8, 145, 168, ${0.16 * (1 - u * 0.6)})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(xs[(rows - 1) * cols + c], ys[(rows - 1) * cols + c]);
        for (let r = rows - 2; r >= 0; r--) ctx.lineTo(xs[r * cols + c], ys[r * cols + c]);
        ctx.stroke();
      }

      // crest sparkle: vertices high on the wave catch the light
      for (let r = 0; r < rows; r++) {
        const near = 1 - r / (rows - 1);
        const base = r * cols;
        for (let c = 0; c < cols; c += 2) {
          const i = base + c;
          const crest = hs[i] - 0.24;
          if (crest <= 0) continue;
          const a = Math.min(1, crest * 3) * (0.3 + near * 0.6);
          const s = 0.8 + near * 1.8;
          ctx.fillStyle = `rgba(6, 179, 204, ${a})`;
          ctx.fillRect(xs[i] - s / 2, ys[i] - s / 2, s, s);
        }
      }

      // signals: comets racing along a contour line
      if (!reduced) {
        spawn -= dt;
        if (spawn <= 0) {
          signals.push({
            row: 2 + ((Math.random() * (rows - 6)) | 0),
            u: -0.1,
            speed: 0.00018 + Math.random() * 0.00022,
            len: 6 + ((Math.random() * 8) | 0),
          });
          spawn = 700 + Math.random() * 1100;
        }
        signals = signals.filter((s) => s.u < 1.15);
        ctx.lineCap = "round";
        for (const s of signals) {
          s.u += s.speed * dt;
          const head = Math.round(s.u * (cols - 1));
          const tail = head - s.len;
          const near = 1 - s.row / (rows - 1);
          const base = s.row * cols;
          for (let c = Math.max(1, tail); c <= Math.min(cols - 1, head); c++) {
            const k = (c - tail) / s.len;
            ctx.strokeStyle = `rgba(34, 211, 234, ${k * (0.45 + near * 0.5)})`;
            ctx.lineWidth = 1 + near * 1.6;
            ctx.beginPath();
            ctx.moveTo(xs[base + c - 1], ys[base + c - 1]);
            ctx.lineTo(xs[base + c], ys[base + c]);
            ctx.stroke();
          }
          if (head >= 0 && head < cols) {
            const x = xs[base + head];
            const y = ys[base + head];
            const rad = 6 + near * 10;
            const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
            g.addColorStop(0, "rgba(255, 255, 255, 0.95)");
            g.addColorStop(0.25, "rgba(34, 211, 234, 0.75)");
            g.addColorStop(1, "rgba(34, 211, 234, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // data motes drifting up out of the field
      for (const m of motes) {
        if (!reduced) {
          m.y -= m.vy * dt;
          m.p += dt * 0.002;
          if (m.y < -10) {
            m.y = horizon + 10;
            m.x = Math.random() * w;
          }
        }
        const life = Math.max(0, Math.min(1, m.y / horizon));
        const a = (0.18 + Math.sin(m.p) * 0.1) * Math.sin(Math.PI * life);
        ctx.fillStyle = `rgba(8, 145, 168, ${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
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
    const onScroll = () => {
      scrollTarget = window.scrollY * 0.0016;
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
    if (!reduced) window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="ai-bg">
      <div className="ai-bg-glow" />
      <div className="ai-bg-sun" />
      <canvas ref={ref} className="ai-bg-canvas" />
    </div>
  );
}
