"use client";

import { useEffect, useRef } from "react";

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctxRaw = c.getContext("2d");
    const heroEl = c.closest<HTMLElement>(".hero");
    if (!heroEl || !ctxRaw) return;
    const ctx = ctxRaw;
    const root = heroEl;

    let w = 0;
    let h = 0;
    let rafId = 0;
    const particles: Array<{
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      phase: number;
      hue: "teal" | "lime";
    }> = [];
    const pointer = { x: null as number | null, y: null as number | null };
    const count = 42;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 800,
        y: Math.random() * 600,
        r: 1.2 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.45 ? "teal" : "lime",
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = root.clientWidth;
      h = root.clientHeight;
      if (w < 1 || h < 1) return;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e: MouseEvent) {
      const rect = root.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }

    function onLeave() {
      pointer.x = null;
      pointer.y = null;
    }

    function draw(t: number) {
      const time = t * 0.00035;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.x += p.vx + Math.sin(time + p.phase) * 0.06;
        p.y += p.vy + Math.cos(time * 0.65 + p.phase) * 0.06;
        if (pointer.x !== null && pointer.y !== null) {
          const gdx = p.x - pointer.x;
          const gdy = p.y - pointer.y;
          const gdist = Math.sqrt(gdx * gdx + gdy * gdy) || 1;
          if (gdist < 160) {
            const push = (1 - gdist / 160) * 0.055;
            p.x += (gdx / gdist) * push;
            p.y += (gdy / gdist) * push;
          }
        }
        if (p.x < -30) p.x = w + 30;
        if (p.x > w + 30) p.x = -30;
        if (p.y < -30) p.y = h + 30;
        if (p.y > h + 30) p.y = -30;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "teal"
            ? "rgba(8, 145, 178, 0.11)"
            : "rgba(132, 204, 22, 0.09)";
        ctx.fill();
      });

      const maxDist = Math.min(140, Math.max(w, h) * 0.18);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.07;
            ctx.strokeStyle = `rgba(8, 145, 178, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    function start() {
      resize();
      rafId = requestAnimationFrame(draw);
    }

    root.addEventListener("mousemove", onMove, { passive: true });
    root.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    if (document.fonts?.ready) {
      void document.fonts.ready.then(start);
    } else {
      start();
    }

    return () => {
      cancelAnimationFrame(rafId);
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="hero__canvas" id="heroCanvas" aria-hidden />
  );
}
