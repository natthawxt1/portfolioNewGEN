import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import "../styles/dock.css";

// Apple-style dock: round icon buttons that grow near the mouse, name shows on hover.
function DockItem({ item, mouseX, spring, distance, base, mag, active }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const dist = useTransform(mouseX, (v) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? v - r.x - r.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(dist, [-distance, 0, distance], [base, mag, base]), spring);

  return (
    <motion.button ref={ref} type="button" className={`dock-item ${active ? "active" : ""}`}
      style={{ width: size, height: size }} onClick={item.onClick} aria-label={item.label}
      onHoverStart={() => setHover(true)} onHoverEnd={() => setHover(false)}
      onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <span className="dock-icon">{item.icon}</span>
      <AnimatePresence>
        {hover && (
          <motion.span className="dock-label" role="tooltip"
            initial={{ opacity: 0, y: 4, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }} transition={{ duration: 0.16 }}>
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      {active && <span className="dock-dot" />}
    </motion.button>
  );
}

export default function MagnificationDock({
  items, activeKey = null, distance = 150, base = 48, mag = 66,
  spring = { mass: 0.1, stiffness: 160, damping: 13 },
}) {
  const mouseX = useMotionValue(Infinity);
  const [fine, setFine] = useState(true);
  useEffect(() => { setFine(matchMedia("(hover: hover) and (pointer: fine)").matches); }, []);

  return (
    <motion.nav className="dock" aria-label="Sections"
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 26, delay: 0.45 }}
      onMouseMove={(e) => fine && mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}>
      {items.map((it) => (
        <DockItem key={it.key} item={it} mouseX={mouseX} spring={spring}
          distance={distance} base={base} mag={fine ? mag : base} active={activeKey === it.key} />
      ))}
    </motion.nav>
  );
}
