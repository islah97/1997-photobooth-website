"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; size: number; speed: number; sway: number; phase: number; glow: number };

/** Specks of gold rising slowly over the whole page, like dust caught in studio light. */
export function GoldParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    // Visitors who asked for less motion get a still page.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // One soft glowing dot, drawn once and stamped for every particle.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const spriteContext = sprite.getContext("2d")!;
    const gradient = spriteContext.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(255, 246, 214, 1)");
    gradient.addColorStop(0.25, "rgba(243, 229, 171, 0.85)");
    gradient.addColorStop(0.6, "rgba(212, 175, 55, 0.25)");
    gradient.addColorStop(1, "rgba(212, 175, 55, 0)");
    spriteContext.fillStyle = gradient;
    spriteContext.fillRect(0, 0, 32, 32);

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const spawn = (anywhere: boolean): Particle => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 20,
      size: 4 + Math.random() * 9,
      speed: 10 + Math.random() * 28, // pixels per second
      sway: 8 + Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      glow: 0.35 + Math.random() * 0.55,
    });

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Fewer specks on small screens keeps phones cool.
      const count = Math.round(Math.min(70, Math.max(28, (width * height) / 22000)));
      particles = Array.from({ length: count }, () => spawn(true));
    };

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, width, height);
      for (const [index, particle] of particles.entries()) {
        particle.y -= particle.speed * seconds;
        particle.phase += seconds * 0.8;
        if (particle.y < -20) particles[index] = spawn(false);
        // Fade in near the bottom, out near the top, and twinkle along the way.
        const rise = 1 - particle.y / height;
        const edge = Math.min(1, rise * 6, (1 - rise) * 4 + 0.15);
        context.globalAlpha = Math.max(0, particle.glow * edge * (0.7 + 0.3 * Math.sin(particle.phase * 3)));
        const x = particle.x + Math.sin(particle.phase) * particle.sway;
        context.drawImage(sprite, x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size);
      }
      frame = requestAnimationFrame(draw);
    };

    // Stop drawing while the tab is hidden.
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 size-full mix-blend-screen"
    />
  );
}
