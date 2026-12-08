import { useEffect, useRef } from "react";
import "../styles/bento.css";

// Adapted from "MagicBento": spotlight + border glow that follow the mouse,
// small 3D tilt, floating particles on hover and a ripple on click.
// Plain CSS + JS (no GSAP), one neutral glow colour to match the Apple-dark look.
const GLOW = "200, 190, 255";

function BentoCard({ item, className = "" }) {
  const ref = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (fine && !reduce) {
        const rx = ((y - r.height / 2) / (r.height / 2)) * -5;
        const ry = ((x - r.width / 2) / (r.width / 2)) * 5;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate(${(x - r.width / 2) * 0.03}px, ${(y - r.height / 2) * 0.03}px)`;
      }
    };
    const enter = () => {
      if (!fine || reduce) return;
      const { width, height } = el.getBoundingClientRect();
      for (let i = 0; i < 8; i++) {
        timers.current.push(setTimeout(() => {
          const p = document.createElement("span");
          p.className = "bento-particle";
          p.style.left = `${Math.random() * width}px`;
          p.style.top = `${Math.random() * height}px`;
          p.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
          p.style.setProperty("--dy", `${(Math.random() - 0.5) * 90}px`);
          p.style.animationDuration = `${2 + Math.random() * 2}s`;
          el.appendChild(p);
        }, i * 90));
      }
    };
    const leave = () => {
      timers.current.forEach(clearTimeout); timers.current = [];
      el.querySelectorAll(".bento-particle").forEach(p => { p.classList.add("out"); setTimeout(() => p.remove(), 300); });
      el.style.transform = "";
    };
    const click = (e) => {
      if (reduce) return;
      const r = el.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "bento-ripple";
      s.style.left = `${e.clientX - r.left}px`; s.style.top = `${e.clientY - r.top}px`;
      el.appendChild(s); setTimeout(() => s.remove(), 800);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", click);
    return () => {
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave); el.removeEventListener("click", click); leave();
    };
  }, []);

  const Tag = item.href ? "a" : "div";
  const linkProps = item.href ? { href: item.href, target: item.href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {};
  return (
    <Tag ref={ref} className={`bento-card ${className}`} style={{ "--glow": GLOW }} {...linkProps}>
      <span className="bento-spot" aria-hidden="true" />
      <span className="bento-edge" aria-hidden="true" />
      <div className="bento-top">
        {item.label && <span className="bento-label">{item.label}</span>}
        <h3 className="bento-title">{item.title}</h3>
      </div>
      {item.desc && <p className="bento-desc">{item.desc}</p>}
      {item.href && <span className="bento-go" aria-hidden="true">↗</span>}
    </Tag>
  );
}

export default function Bento({ items, layout = "links" }) {
  return (
    <div className={`bento bento-${layout}`}>
      {items.map((it, i) => <BentoCard key={it.title} item={it} className={`b-${i}`} />)}
    </div>
  );
}
