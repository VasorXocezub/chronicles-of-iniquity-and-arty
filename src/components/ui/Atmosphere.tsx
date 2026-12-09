"use client";

import { useEffect, useRef } from "react";

function prefersReduced() {
  const attr = document.documentElement.dataset.motion;
  if (attr === "reduced") return true;
  if (attr === "full") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Falling snow plus drifting magical motes, drawn on a single canvas.
 * Pauses when the tab is hidden; freezes into a still frame for reduced motion.
 */
export function Atmosphere({ snow = 120, motes = 26, warm = false, wind = 0, speed = 1, className = "" }: { snow?: number; motes?: number; warm?: boolean; wind?: number; speed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const scale = Math.min(1, (w * h) / (1440 * 900));
    const flakes = Array.from({ length: Math.round(snow * Math.max(0.35, scale)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 2.4,
      vy: 0.25 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      sway: 0.3 + Math.random() * 0.8,
    }));
    const dots = Array.from({ length: Math.round(motes * Math.max(0.4, scale)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.2,
      vy: -(0.1 + Math.random() * 0.35),
      phase: Math.random() * Math.PI * 2,
      hue: Math.random(),
    }));

    let raf = 0;
    let t = 0;
    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, w, h);
      t += 0.016;
      for (const f of flakes) {
        if (animate) {
          f.y += f.vy * speed;
          f.x += Math.sin(t * f.sway + f.phase) * 0.35 + wind * (0.6 + f.r / 3);
          if (f.y > h + 5) {
            f.y = -5;
            f.x = Math.random() * w;
          }
          if (f.x > w + 10) f.x = -10;
          else if (f.x < -10) f.x = w + 10;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(247,251,255,${0.35 + f.r / 4.5})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const d of dots) {
        if (animate) {
          d.y += d.vy;
          d.x += Math.sin(t * 0.6 + d.phase) * 0.25;
          if (d.y < -10) {
            d.y = h + 10;
            d.x = Math.random() * w;
          }
        }
        const pulse = 0.5 + Math.sin(t * 2 + d.phase) * 0.5;
        const color = warm || d.hue > 0.55 ? "255,217,138" : "159,208,198";
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 6);
        g.addColorStop(0, `rgba(${color},${0.55 * pulse + 0.2})`);
        g.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (prefersReduced()) draw(false);
      else loop();
    };
    start();
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onResize = () => {
      resize();
      if (prefersReduced()) draw(false);
    };
    const mo = new MutationObserver(start);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, [snow, motes, warm, wind, speed]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}
