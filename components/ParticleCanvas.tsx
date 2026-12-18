"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number; opacity: number;
}

const PARTICLE_COUNT = 60;
const PARTICLE_COUNT_MOBILE = 30;
const FRAME_INTERVAL = 1000 / 30; // cap at 30fps

function makeParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
    r: 1 + Math.random() * 0.5,
    opacity: 0.18 + Math.random() * 0.17,
  };
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT;

    // Accent colour channels come from the active theme (e.g. "0 255 136").
    const readAccent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "0 255 136";
    let accent = readAccent();
    const themeObserver = new MutationObserver(() => { accent = readAccent(); if (reduced) draw(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => { accent = readAccent(); if (reduced) draw(); };
    schemeQuery.addEventListener("change", onScheme);

    let particles: Particle[] = [];
    let rafId: number;
    let lastTime = 0;

    function init() {
      particles = Array.from({ length: count }, () => makeParticle(canvas!.width, canvas!.height));
    }

    function draw() {
      const { width: w, height: h } = canvas!;
      ctx!.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particles[i].x;
          const dy = particles[j].y - particles[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.strokeStyle = `rgb(${accent} / ${(1 - dist / 120) * 0.15})`;
            ctx!.lineWidth = 0.5;
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgb(${accent} / ${p.opacity})`;
        ctx!.fill();
      }
    }

    function tick(now: number) {
      rafId = requestAnimationFrame(tick);
      if (now - lastTime < FRAME_INTERVAL) return;
      lastTime = now;
      const { width: w, height: h } = canvas!;
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      draw();
    }

    function resize(w: number, h: number) {
      canvas!.width = w;
      canvas!.height = h;
    }

    const parent = canvas.parentElement;
    if (parent) resize(parent.offsetWidth, parent.offsetHeight);
    init();

    if (reduced) {
      draw();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && parent) {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          resize(entry.contentRect.width, entry.contentRect.height);
          init();
          if (reduced) draw();
        }
      });
      ro.observe(parent);
    } else if (parent) {
      const onResize = () => { resize(parent.offsetWidth, parent.offsetHeight); init(); if (reduced) draw(); };
      window.addEventListener("resize", onResize);
      return () => { window.removeEventListener("resize", onResize); themeObserver.disconnect(); schemeQuery.removeEventListener("change", onScheme); if (!reduced) cancelAnimationFrame(rafId); };
    }

    return () => { if (!reduced) cancelAnimationFrame(rafId); ro?.disconnect(); themeObserver.disconnect(); schemeQuery.removeEventListener("change", onScheme); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", width: "100%", height: "100%" }}
    />
  );
}
