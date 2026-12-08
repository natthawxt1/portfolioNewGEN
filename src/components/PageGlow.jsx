import { useEffect, useRef } from "react";
import { GlowLayers } from "./GlowingEdge";

// Glowing edge around the whole screen: the edge nearest the pointer lights up.
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);

export default function PageGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e) => {
      const w = innerWidth, h = innerHeight, cx = w / 2, cy = h / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const kx = dx ? cx / Math.abs(dx) : Infinity, ky = dy ? cy / Math.abs(dy) : Infinity;
      let deg = Math.atan2(dy, dx) * 180 / Math.PI + 90; if (deg < 0) deg += 360;
      el.style.setProperty("--pointer-deg", `${deg.toFixed(1)}deg`);
      el.style.setProperty("--pointer-d", (clamp(1 / Math.min(kx, ky)) * 100).toFixed(1));
      el.classList.add("ge-active"); el.classList.remove("ge-animating");
    };
    const leave = () => el.classList.remove("ge-active");
    addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);

    // intro sweep
    let raf, start;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = reduce ? 0 : setTimeout(() => {
      el.classList.add("ge-animating"); start = performance.now();
      const step = (now) => {
        if (!el.classList.contains("ge-animating")) return;
        const t = (now - start) / 3200;
        const d = t < 0.2 ? t / 0.2 : t > 0.7 ? Math.max(0, 1 - (t - 0.7) / 0.3) : 1;
        el.style.setProperty("--pointer-d", (d * 100).toFixed(1));
        el.style.setProperty("--pointer-deg", `${110 + 355 * (1 - (1 - t) ** 3)}deg`);
        if (t < 1) raf = requestAnimationFrame(step); else el.classList.remove("ge-animating");
      };
      raf = requestAnimationFrame(step);
    }, 600);
    return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); clearTimeout(t0); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="ge-card ge-page" aria-hidden="true"><GlowLayers /></div>;
}
