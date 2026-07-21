"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; hue: number; life: number };

export default function FlowField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parent = canvas.parentElement as HTMLElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let particles: P[] = [];
    let t = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const SPEED = 1.15;
    const FIELD = 0.0016; // spatial frequency of the flow

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const spawn = (): P => ({
      x: Math.random() * width,
      y: Math.random() * height,
      hue: rand(0, 1),
      life: rand(60, 260),
    });

    const build = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(520, Math.floor((width * height) / 3400));
      particles = Array.from({ length: count }, spawn);
      ctx.clearRect(0, 0, width, height);
    };

    // smooth, organic angle field (layered trig ≈ flowing noise)
    const angleAt = (x: number, y: number) => {
      const a =
        Math.sin(x * FIELD + t) +
        Math.cos(y * FIELD - t * 0.8) +
        Math.sin((x + y) * FIELD * 0.6 + t * 1.3);
      return a * 1.15;
    };

    const draw = () => {
      // fade previous frame toward transparent -> trailing flow, page bg shows through
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = 1.15;

      for (const p of particles) {
        let a = angleAt(p.x, p.y);

        // swirl toward the cursor for interactivity
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 220) {
            const ma = Math.atan2(dy, dx) + Math.PI / 2;
            const w = (1 - d / 220) * 0.9;
            a = a * (1 - w) + ma * w;
          }
        }

        const nx = p.x + Math.cos(a) * SPEED;
        const ny = p.y + Math.sin(a) * SPEED;

        // blue → cyan by hue
        const r = Math.round(0 + p.hue * 46);
        const g = Math.round(184 - p.hue * 61);
        const b = 255;
        ctx.strokeStyle = `rgba(${r},${g},${b},0.16)`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        p.x = nx;
        p.y = ny;
        p.life -= 1;

        if (p.x < -10 || p.x > width + 10 || p.y < -10 || p.y > height + 10 || p.life <= 0) {
          Object.assign(p, spawn());
          if (Math.random() < 0.5) {
            p.x = Math.random() * width;
            p.y = Math.random() < 0.5 ? 0 : height;
          }
        }
      }

      t += 0.0022;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = mouse.y >= 0 && mouse.y <= height;
    };
    const onLeave = () => (mouse.active = false);
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduce) raf = requestAnimationFrame(draw);
    };

    build();
    if (reduce) {
      // one calm static frame
      for (let i = 0; i < 3; i++) draw();
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", build);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="neural-canvas" aria-hidden="true" />;
}
