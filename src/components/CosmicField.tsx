"use client";

import { useEffect, useRef } from "react";

// A small, self-contained particle field. No animation library or network calls.
export function CosmicField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let phase = 0;
    let previous = 0;
    let color = "";
    const particles = Array.from({ length: 140 }, (_, i) => ({
      angle: i * 2.399963,
      radius: 24 + Math.sqrt(i / 140) * 290,
      size: i % 11 === 0 ? 1.25 : .6,
      alpha: .15 + (i % 7) * .07,
    }));

    function draw(time: number) {
      if (!canvas || !context) return;
      if (previous) phase += Math.min(time - previous, 50) * .000014;
      previous = time;
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      for (const particle of particles) {
        const angle = particle.angle + phase * (320 / (particle.radius + 80));
        const x = Math.cos(angle) * particle.radius;
        const y = Math.sin(angle) * particle.radius * .28;
        const tilt = -.38;
        context.globalAlpha = particle.alpha;
        context.beginPath();
        context.arc(width / 2 + x * Math.cos(tilt) - y * Math.sin(tilt), height / 2 + x * Math.sin(tilt) + y * Math.cos(tilt), particle.size, 0, Math.PI * 2);
        context.fill();
      }
      if (!motion.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function restart() {
      cancelAnimationFrame(frame);
      previous = 0;
      color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    }

    const resize = new ResizeObserver(entries => {
      const rect = entries[0].contentRect;
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    observer.observe(canvas);
    const theme = new MutationObserver(restart);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    motion.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
    };
  }, []);

  return <canvas ref={canvasRef} className="cosmic-canvas" aria-hidden="true" />;
}
