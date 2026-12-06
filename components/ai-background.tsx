"use client";

import { useEffect, useRef } from "react";

type Signal = { row: number; u: number; speed: number; len: number };
type Mote = { x: number; y: number; vy: number; r: number };

const FRAME = 1000 / 24; // the field moves slowly, 24 fps is plenty and saves most of the work
const SPEED = 0.38; // wave speed: a slow, calm drift
const Z_NEAR = 1;
const Z_FAR = 9;
const CAM = 0.95; // camera height above the surface

/**
 * Site-wide background: the "signal field". A wide surface of light runs to a
 * glowing horizon and breathes slowly like a waveform; now and then a signal
 * glides along one of its contour lines and motes drift up out of it.
 * Built to stay light: 24 fps, capped pixel ratio, gradients cached per resize,
 * batched draws, paused when the tab is hidden, one still frame under reduced
 * motion. It does not react to the cursor or to scrolling.
 */
export function AIBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let rows = 0;
    let cols = 0;
    let horizon = 0;
    let xs = new Float32Array(0);
    let ys = new Float32Array(0);
    let hs = new Float32Array(0);
    let us = new Float32Array(0);
    // per-row constants, computed once per resize
    let rowZ = new Float32Array(0);
    let rowScale = new Float32Array(0);
    let rowSpread = new Float32Array(0);
    let rowWidth = new Float32Array(0);
    let rowStroke: CanvasGradient[] = [];
    let colStroke: CanvasGradient[] = [];
    let haze: CanvasGradient | null = null;
    let signals: Signal[] = [];
    let motes: Mote[] = [];
    let raf = 0;
    let last = 0;
    let acc = 0;
    let t = Math.random() * 20;
    let spawn = 1800;

    const seed = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const small = w < 768;
      const dpr = 0.8; // soft lines need no retina pixels: draw a little under 1x and let the browser scale up
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      rows = small ? 20 : 30;
      cols = small ? 36 : Math.round(Math.min(72, Math.max(48, w / 22)));
      horizon = h * (small ? 0.48 : 0.4);
      const focal = h * 0.5;
      xs = new Float32Array(rows * cols);
      ys = new Float32Array(rows * cols);
      hs = new Float32Array(rows * cols);
      us = new Float32Array(cols);
      for (let c = 0; c < cols; c++) us[c] = (c / (cols - 1)) * 2 - 1;

      rowZ = new Float32Array(rows);
      rowScale = new Float32Array(rows);
      rowSpread = new Float32Array(rows);
      rowWidth = new Float32Array(rows);
      rowStroke = [];
      for (let r = 0; r < rows; r++) {
        const f = r / (rows - 1);
        const near = 1 - f;
        rowZ[r] = Z_NEAR + (Z_FAR - Z_NEAR) * f;
        rowScale[r] = focal / rowZ[r];
        rowSpread[r] = w * (0.62 + 0.55 * near); // rows widen as they come closer
        rowWidth[r] = 0.6 + near * 0.9;
        const a = 0.07 + 0.38 * Math.pow(near, 1.1) * Math.min(1, f * 6 + 0.3);
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, `rgba(6, 179, 204, ${a * 0.55})`);
        g.addColorStop(0.35, `rgba(8, 145, 168, ${a})`);
        g.addColorStop(0.68, `rgba(63, 123, 255, ${a * 0.85})`);
        g.addColorStop(1, `rgba(139, 107, 255, ${a * 0.55})`);
        rowStroke.push(g);
      }
      colStroke = [];
      for (let c = 0; c < cols; c += 4) {
        const g = ctx.createLinearGradient(0, horizon, 0, h);
        g.addColorStop(0, "rgba(8, 145, 168, 0)");
        g.addColorStop(1, `rgba(8, 145, 168, ${0.15 * (1 - Math.abs(us[c]) * 0.6)})`);
        colStroke.push(g);
      }
      haze = ctx.createLinearGradient(0, horizon - 90, 0, horizon + 140);
      haze.addColorStop(0, "rgba(34, 211, 234, 0)");
      haze.addColorStop(0.45, "rgba(34, 211, 234, 0.1)");
      haze.addColorStop(1, "rgba(34, 211, 234, 0)");

      signals = [];
      motes = Array.from({ length: small ? 12 : 24 }, () => ({
        x: Math.random() * w,
        y: Math.random() * horizon,
        vy: 0.003 + Math.random() * 0.006,
        r: 0.7 + Math.random() * 1.1,
      }));
    };

    const project = () => {
      const tt = t * SPEED;
      for (let r = 0; r < rows; r++) {
        const z = rowZ[r];
        const scale = rowScale[r];
        const spread = rowSpread[r];
        const zA = tt * 0.55 + z * 0.62;
        const zB = z * 1.05 - tt * 0.7;
        const zC = z * 1.9 + tt * 1.25;
        const base = r * cols;
        for (let c = 0; c < cols; c++) {
          const u = us[c];
          const y = 0.32 * Math.sin(u * 3.1 + zA) + 0.2 * Math.sin(zB + u * 1.9) + 0.08 * Math.sin(u * 7.3 + zC);
          const i = base + c;
          xs[i] = w / 2 + u * spread;
          ys[i] = horizon + (CAM - y) * scale;
          hs[i] = y;
        }
      }
    };

    const render = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      if (haze) {
        ctx.fillStyle = haze;
        ctx.fillRect(0, horizon - 90, w, 230);
      }
      project();

      // contour lines, far to near
      ctx.lineJoin = "round";
      for (let r = rows - 1; r >= 0; r--) {
        ctx.strokeStyle = rowStroke[r];
        ctx.lineWidth = rowWidth[r];
        const base = r * cols;
        ctx.beginPath();
        ctx.moveTo(xs[base], ys[base]);
        for (let c = 1; c < cols; c++) ctx.lineTo(xs[base + c], ys[base + c]);
        ctx.stroke();
      }

      // sparse depth lines turn the contours into a wire terrain
      ctx.lineWidth = 0.7;
      for (let k = 0, c = 0; c < cols; c += 4, k++) {
        ctx.strokeStyle = colStroke[k];
        ctx.beginPath();
        ctx.moveTo(xs[(rows - 1) * cols + c], ys[(rows - 1) * cols + c]);
        for (let r = rows - 2; r >= 0; r--) ctx.lineTo(xs[r * cols + c], ys[r * cols + c]);
        ctx.stroke();
      }

      // crests catch the light: two batched fills instead of one per point
      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass ? "rgba(6, 179, 204, 0.55)" : "rgba(6, 179, 204, 0.25)";
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const s = 0.8 + (1 - r / (rows - 1)) * 1.6;
          const base = r * cols;
          for (let c = 0; c < cols; c += 2) {
            const v = hs[base + c];
            if (pass ? v > 0.38 : v > 0.24 && v <= 0.38) ctx.rect(xs[base + c] - s / 2, ys[base + c] - s / 2, s, s);
          }
        }
        ctx.fill();
      }

      // signals: an occasional slow glide along one contour line
      if (!reduced) {
        spawn -= dt;
        if (spawn <= 0 && signals.length < 3) {
          signals.push({
            row: 2 + ((Math.random() * (rows - 6)) | 0),
            u: 0,
            speed: 0.00006 + Math.random() * 0.00005,
            len: 7 + ((Math.random() * 6) | 0),
          });
          spawn = 2600 + Math.random() * 2600;
        }
        signals = signals.filter((s) => s.u < 1.2);
        ctx.lineCap = "round";
        for (const s of signals) {
          s.u += s.speed * dt;
          const head = Math.min(cols - 1, Math.round(s.u * (cols - 1)));
          const tail = Math.max(0, head - s.len);
          const fade = Math.min(1, (1.2 - s.u) * 4) * Math.min(1, s.u * 8);
          if (head - tail < 1 || fade <= 0) continue;
          const near = 1 - s.row / (rows - 1);
          const base = s.row * cols;
          const g = ctx.createLinearGradient(xs[base + tail], 0, xs[base + head], 0);
          g.addColorStop(0, "rgba(34, 211, 234, 0)");
          g.addColorStop(1, `rgba(34, 211, 234, ${(0.5 + near * 0.4) * fade})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.2 + near * 1.4;
          ctx.beginPath();
          ctx.moveTo(xs[base + tail], ys[base + tail]);
          for (let c = tail + 1; c <= head; c++) ctx.lineTo(xs[base + c], ys[base + c]);
          ctx.stroke();
          ctx.fillStyle = `rgba(34, 211, 234, ${0.35 * fade})`;
          ctx.beginPath();
          ctx.arc(xs[base + head], ys[base + head], 3 + near * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // data motes drifting up out of the field, one batched fill
      ctx.fillStyle = "rgba(8, 145, 168, 0.22)";
      ctx.beginPath();
      for (const m of motes) {
        if (!reduced) {
          m.y -= m.vy * dt;
          if (m.y < -10) {
            m.y = horizon + 10;
            m.x = Math.random() * w;
          }
        }
        ctx.moveTo(m.x + m.r, m.y);
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(100, now - last);
      last = now;
      acc += dt;
      if (acc < FRAME) return;
      const step = Math.min(acc, 100);
      acc = 0;
      t += step * 0.001;
      render(step);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      acc = FRAME;
      raf = requestAnimationFrame(tick);
    };

    let resizeId = 0;
    const onResize = () => {
      window.clearTimeout(resizeId);
      resizeId = window.setTimeout(() => {
        // phones fire resize while the URL bar moves; only re-seed on a real change
        if (Math.abs(window.innerWidth - w) > 40 || Math.abs(window.innerHeight - h) > 160) {
          seed();
          if (reduced) render(0);
        }
      }, 150);
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduced) start();
    };

    seed();
    if (reduced) render(0);
    else start();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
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
