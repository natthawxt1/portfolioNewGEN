import { useEffect, useRef } from "react";
import "../styles/glowing-edge.css";

// Adapted from "Colored, Glowing Edge Card": a mesh-gradient border + glow
// that follows the pointer. Plain CSS (no Tailwind) to match this project.
const clamp = (v, min = 0, max = 100) => Math.min(Math.max(v, min), max);

export function useGlowingEdge() {
  const ref = useRef(null);

  const onPointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const cx = r.width / 2, cy = r.height / 2, dx = x - cx, dy = y - cy;
    const kx = dx ? cx / Math.abs(dx) : Infinity;
    const ky = dy ? cy / Math.abs(dy) : Infinity;
    const edge = clamp(1 / Math.min(kx, ky), 0, 1);
    let deg = dx || dy ? Math.atan2(dy, dx) * 180 / Math.PI + 90 : 0;
    if (deg < 0) deg += 360;
    el.style.setProperty("--pointer-deg", `${deg.toFixed(2)}deg`);
    el.style.setProperty("--pointer-d", (edge * 100).toFixed(2));
    el.classList.remove("ge-animating");
  };

  // Intro: glow sweeps once around the card
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, start;
    const t0 = setTimeout(() => {
      el.classList.add("ge-animating");
      start = performance.now();
      const step = (now) => {
        if (!el.classList.contains("ge-animating")) return;
        const t = (now - start) / 3000;
        const d = t < 0.2 ? t / 0.2 : t > 0.7 ? Math.max(0, 1 - (t - 0.7) / 0.3) : 1;
        el.style.setProperty("--pointer-d", (d * 100).toFixed(1));
        el.style.setProperty("--pointer-deg", `${110 + 355 * (1 - (1 - t) ** 3)}deg`);
        if (t < 1) raf = requestAnimationFrame(step);
        else el.classList.remove("ge-animating");
      };
      raf = requestAnimationFrame(step);
    }, 700);
    return () => { clearTimeout(t0); cancelAnimationFrame(raf); };
  }, []);

  return { ref, onPointerMove };
}

export function GlowLayers() {
  return (
    <>
      <div className="ge-border" aria-hidden="true" />
      <div className="ge-bg" aria-hidden="true" />
      <div className="ge-glow" aria-hidden="true" />
    </>
  );
}
