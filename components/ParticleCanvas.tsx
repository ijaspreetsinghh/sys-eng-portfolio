"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
}

const PARTICLE_COUNT = 60;
const GREEN = "0,255,136";

function makeParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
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

    let particles: Particle[] = [];
    let rafId: number;

    function init() {
      const w = canvas!.width;
      const h = canvas!.height;
      particles = Array.from({ length: PARTICLE_COUNT }, () => makeParticle(w, h));
    }

    function draw() {
      const w = canvas!.width;
      const h = canvas!.height;
      ctx!.clearRect(0, 0, w, h);

      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particles[i].x;
          const dy = particles[j].y - particles[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const lineOpacity = (1 - dist / 120) * 0.15;
            ctx!.beginPath();
            ctx!.strokeStyle = `rgba(${GREEN},${lineOpacity})`;
            ctx!.lineWidth = 0.5;
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
      }

      // Draw dots
      for (const p of particles) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${GREEN},${p.opacity})`;
        ctx!.fill();
      }
    }

    function tick() {
      const w = canvas!.width;
      const h = canvas!.height;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      draw();
      rafId = requestAnimationFrame(tick);
    }

    function resize(w: number, h: number) {
      canvas!.width = w;
      canvas!.height = h;
    }

    // Set initial size from parent
    const parent = canvas.parentElement;
    if (parent) {
      resize(parent.offsetWidth, parent.offsetHeight);
    }

    init();

    if (reduced) {
      draw(); // static render only
    } else {
      rafId = requestAnimationFrame(tick);
    }

    // ResizeObserver to keep canvas in sync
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
      const onResize = () => {
        resize(parent.offsetWidth, parent.offsetHeight);
        init();
        if (reduced) draw();
      };
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        if (!reduced) cancelAnimationFrame(rafId);
      };
    }

    return () => {
      if (!reduced) cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        width: "100%",
        height: "100%",
      }}
    />
  );
}
