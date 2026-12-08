import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/folder.css";

// Adapted from "InteractiveFolder": click to open, papers fly out.
// Here the papers carry the project's tags; the open state shows a short
// description and one button to the real link (Figma / live site).
const darken = (hex, p) => {
  let c = hex.replace("#", "");
  if (c.length === 3) c = c.split("").map(x => x + x).join("");
  const n = parseInt(c, 16);
  const f = v => Math.max(0, Math.min(255, Math.floor(v * (1 - p))));
  return `rgb(${f((n >> 16) & 255)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
};
const OPEN = [
  { x: "-120%", y: "-70%", rotate: -14 },
  { x: "18%", y: "-70%", rotate: 14 },
  { x: "-50%", y: "-100%", rotate: 4 },
];

export default function ProjectFolder({ project, color = "#2c2c31", icon }) {
  const { name, desc, role, tags = [], url, live } = project;
  const [open, setOpen] = useState(false);
  const [drift, setDrift] = useState({ i: null, x: 0, y: 0 });
  const papers = [...tags.slice(0, 3)];
  while (papers.length < 3) papers.push(null);

  const paperAnim = (i) => {
    if (!open) return { x: "-50%", y: "12%", rotate: 0, scale: 1 };
    const b = OPEN[i];
    return drift.i === i
      ? { x: `calc(${b.x} + ${drift.x}px)`, y: `calc(${b.y} + ${drift.y}px)`, rotate: b.rotate, scale: 1.08 }
      : { ...b, scale: 1 };
  };

  return (
    <div className={`pf ${open ? "pf-open" : ""}`}>
      <button type="button" className="pf-hit" onClick={() => setOpen(o => !o)} aria-expanded={open}
        aria-label={`${name} – ${open ? "close" : "open"}`}>
        <div className="pf-back" style={{ background: darken(color, 0.18) }}>
          <span className="pf-tab" style={{ background: darken(color, 0.18) }} />
          {papers.map((t, i) => (
            <motion.div key={i} className={`pf-paper pf-paper-${i}`}
              animate={paperAnim(i)} transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onMouseMove={(e) => {
                if (!open) return;
                const r = e.currentTarget.getBoundingClientRect();
                setDrift({ i, x: (e.clientX - r.left - r.width / 2) * 0.2, y: (e.clientY - r.top - r.height / 2) * 0.2 });
              }}
              onMouseLeave={() => setDrift({ i: null, x: 0, y: 0 })}>
              {t ? <span>{t}</span> : <i className="pf-lines"><b /><b /><b /></i>}
            </motion.div>
          ))}
          {[1, -1].map(side => (
            <motion.div key={side} className={`pf-flap ${side > 0 ? "l" : "r"}`} style={{ background: color }}
              animate={{ skewX: open ? 15 * side : 0, scaleY: open ? 0.6 : 1, y: open ? 4 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}>
            </motion.div>
          ))}
          <motion.span className="pf-icon" animate={{ opacity: open ? 0 : 1, y: open ? 6 : 0 }} transition={{ duration: 0.2 }}>{icon}</motion.span>
        </div>
      </button>
      <div className="pf-name">{name}</div>

      <AnimatePresence>
        {open && (
          <motion.div className="pf-info" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
            <p>{desc}</p>
            <p className="pf-role">{role}</p>
            <div className="pf-links">
              {url && <a href={url} target="_blank" rel="noreferrer">View in Figma →</a>}
              {live && <a href={live} target="_blank" rel="noreferrer" className="ghost">Live site →</a>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
