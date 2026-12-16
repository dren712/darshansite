"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const TAU = Math.PI * 2;

// Original woven-particle geometry. Frame updates stay outside React state.
export function CosmicField() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const refreshRef = useRef<(() => void) | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!scene || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let bounds = scene.getBoundingClientRect();
    let width = 0, height = 0, frame = 0, elapsed = 0, previous = 0;
    let visible = true, color = "";
    let tiltX = 0, tiltY = 0, scrollDepth = 0, scrollTarget = 0;
    const pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };

    // Repeatable placement gives reduced-motion visitors a composed still.
    let seed = 712;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const dust = Array.from({ length: 110 }, () => ({
      x: random(), y: random(), depth: .2 + random() * .8,
      size: .35 + random() * .6, alpha: .15 + random() * .4,
    }));
    const threads = Array.from({ length: 1728 }, (_, i) => ({
      angle: (i % 108) / 108 * TAU,
      strand: Math.floor(i / 108) / 16 * TAU,
      scatter: (random() - .5) * .045,
      size: .4 + random() * .6, alpha: .35 + random() * .65,
      dx: 0, dy: 0,
    }));

    function schedule() {
      if (!frame && visible && !document.hidden && width > 0 && height > 0) frame = requestAnimationFrame(draw);
    }

    function draw(time: number) {
      if (!context || !canvas || !scene) return;
      frame = 0;
      const still = motion.matches || pausedRef.current;
      const delta = previous ? Math.min((time - previous) / 1000, .04) : 0;
      previous = time;
      if (!still) elapsed += delta;
      const ease = still ? 0 : 1 - Math.exp(-delta * 5);
      tiltX += ((pointer.active ? pointer.nx : 0) - tiltX) * ease;
      tiltY += ((pointer.active ? pointer.ny : 0) - tiltY) * ease;
      scrollDepth += (scrollTarget - scrollDepth) * ease;
      scene.style.setProperty("--field-x", `${tiltX * -9}px`);
      scene.style.setProperty("--field-y", `${tiltY * -6}px`);
      scene.style.setProperty("--field-turn", `${tiltX * -1.2}deg`);
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      for (const star of dust) {
        const x = star.x * width + tiltX * star.depth * 18;
        const y = star.y * height + tiltY * star.depth * 12 - scrollDepth * star.depth * 12;
        context.globalAlpha = star.alpha;
        context.fillRect(x, y, star.size, star.size);
      }

      const radius = Math.min(width * .34, height * .76);
      const pitch = 1.03 + tiltY * .24 + scrollDepth * .08;
      const turn = -.2 + tiltX * .17;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const ct = Math.cos(turn), st = Math.sin(turn);
      const step = width < 520 ? 2 : 1;
      const settle = still ? 0 : 1 - Math.exp(-delta * 8);
      for (let i = 0; i < threads.length; i += step) {
        const point = threads[i];
        const a = point.angle + elapsed * .095;
        // Sixteen streams weave around an empty centre, not a sun / planets.
        const wave = Math.sin(a * 3 + elapsed * .3 + point.strand) * .07;
        const tube = point.strand + a * 2 + elapsed * .12;
        const ring = radius * (.86 + .1 * Math.cos(a * 2 - elapsed * .17));
        const cross = radius * (.24 + wave + point.scatter);
        const x = (ring + Math.cos(tube) * cross) * Math.cos(a);
        const y = (ring + Math.cos(tube) * cross) * Math.sin(a);
        const z = Math.sin(tube) * cross;
        const py = y * cp - z * sp, pz = y * sp + z * cp;
        const perspective = 1 / (1 + pz / (radius * 5));
        const sx = width / 2 + (x * ct - py * st) * perspective + tiltX * 11;
        const sy = height * .47 + (x * st + py * ct) * perspective + tiltY * 8;
        let pushX = 0, pushY = 0;
        if (pointer.active && !still) {
          const ex = sx - pointer.x, ey = sy - pointer.y;
          const distance = Math.hypot(ex, ey), reach = Math.min(115, width * .25);
          if (distance < reach) {
            const force = (1 - distance / reach) ** 2 * 76;
            // The tangential component bends the wake instead of just scattering dots.
            const safe = Math.max(distance, 1);
            pushX = (ex - ey * .45) / safe * force;
            pushY = (ey + ex * .45) / safe * force;
          }
        }
        point.dx += (pushX - point.dx) * settle;
        point.dy += (pushY - point.dy) * settle;
        const depth = (pz / radius + 1.3) / 2.6;
        context.globalAlpha = point.alpha * (.2 + depth * .7);
        context.beginPath();
        context.arc(sx + point.dx, sy + point.dy, point.size * perspective, 0, TAU);
        context.fill();
      }
      context.globalAlpha = 1;
      if (!still) schedule();
    }

    function refresh() {
      cancelAnimationFrame(frame);
      frame = previous = 0;
      color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      schedule();
    }

    function leave() {
      pointer.active = false;
      pointer.nx = pointer.ny = 0;
    }

    function move(event: PointerEvent) {
      // Track the cursor while paused; the drawing stays frozen, but resume uses its current position.
      if (event.pointerType === "touch" || !finePointer.matches || motion.matches) return;
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
      pointer.nx = (pointer.x / width - .5) * 2;
      pointer.ny = (pointer.y / height - .5) * 2;
    }

    function measurePosition() {
      if (!scene) return;
      bounds = scene.getBoundingClientRect();
      scrollTarget = Math.max(0, Math.min(1, -bounds.top / Math.max(height, 1)));
      leave();
    }

    function motionChanged() {
      leave();
      if (motion.matches) {
        elapsed = tiltX = tiltY = scrollDepth = 0;
        for (const point of threads) point.dx = point.dy = 0;
      }
      refresh();
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      measurePosition();
      refresh();
    });
    resize.observe(scene);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) measurePosition();
      refresh();
    });
    intersection.observe(scene);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    refreshRef.current = refresh;
    motion.addEventListener("change", motionChanged);
    finePointer.addEventListener("change", leave);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", measurePosition, { passive: true });
    window.addEventListener("resize", measurePosition, { passive: true });
    window.addEventListener("blur", leave);
    window.addEventListener("pointercancel", leave);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelAnimationFrame(frame);
      refreshRef.current = null;
      resize.disconnect();
      intersection.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", motionChanged);
      finePointer.removeEventListener("change", leave);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", measurePosition);
      window.removeEventListener("resize", measurePosition);
      window.removeEventListener("blur", leave);
      window.removeEventListener("pointercancel", leave);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  function toggleMotion() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    refreshRef.current?.();
  }

  return <div ref={sceneRef} className="cosmic-scene">
    <canvas ref={canvasRef} className="cosmic-canvas" aria-hidden="true" />
    <svg className="verse-flow" viewBox="0 0 900 330" fill="none" aria-hidden="true">
      <defs>
        <path id="verse-inward" d="M120 145C220 10 610 3 780 140" />
        <path id="verse-outward" d="M110 199C300 334 633 302 790 186" />
      </defs>
      <path className="cosmic-contour" d="M98 196C185 43 655 38 802 137M132 221C353 308 651 285 767 190" />
      <text className="cosmic-verse" lang="sa"><textPath href="#verse-inward" startOffset="50%" textAnchor="middle">कर्मण्येवाधिकारस्ते मा फलेषु कदाचन</textPath></text>
      <text className="cosmic-verse" lang="sa"><textPath href="#verse-outward" startOffset="50%" textAnchor="middle">मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि</textPath></text>
      <text x="450" y="163" textAnchor="middle" className="cosmic-word" lang="sa">कर्म</text>
      <text x="450" y="187" textAnchor="middle" className="cosmic-center-note">LET THE WORK BE YOURS.</text>
    </svg>
    <span className="cosmos-instruction" aria-hidden="true"><span className="pointer-instruction">MOVE THROUGH THE FIELD</span><span className="touch-instruction">A LITTLE COSMIC CURIOSITY</span></span>
    <button type="button" className="cosmos-motion-toggle" onClick={toggleMotion} aria-pressed={paused} aria-label={paused ? "Resume cosmic motion" : "Pause cosmic motion"}>{paused ? <Play size={10} /> : <Pause size={10} />}<span>{paused ? "Resume motion" : "Pause motion"}</span></button>
  </div>;
}
