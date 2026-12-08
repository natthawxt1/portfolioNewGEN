import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/floatwindow.css";

const WINDOW_TITLES = {
  about: "About Me",
  skills: "My Skills",
  work: "My Work",
  links: "Links",
  faq: "FAQ",
  contact: "Contact Me",
  resume: "My Resume",
};

const spring = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 };

const variants = {
  hidden: { opacity: 0, scale: 0.88, y: 24, filter: "blur(8px)" },
  visible: { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", transition: { ...spring } },
  exit: { opacity: 0, scale: 0.9, y: 16, filter: "blur(6px)", transition: { duration: 0.22, ease: "easeIn" } },
};

export default function FloatWindow({ panelKey, children, onClose, defaultPos }) {
  const constraintsRef = useRef(null);
  const [minimised, setMinimised] = useState(false);
  const [maximised, setMaximised] = useState(false);
  const [size, setSize] = useState({ w: 480, h: null }); // null h = auto
  const resizing = useRef(null);

  const title = WINDOW_TITLES[panelKey] || panelKey;

  // ── Resize (drag bottom-right corner) ──────────────────────
  const onResizeStart = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();
    if (maximised) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = size.w;
    const startH = size.h ?? 400; // fallback if auto

    const onMouseMove = (ev) => {
      const newW = Math.max(320, startW + (ev.clientX - startX));
      const newH = Math.max(200, startH + (ev.clientY - startY));
      setSize({ w: newW, h: newH });
    };
    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }, [maximised, size]);

  // ── Toggle maximise ────────────────────────────────────────
  const toggleMax = () => {
    setMaximised(v => !v);
    setMinimised(false);
  };

  // ── Dynamic styles ─────────────────────────────────────────
  const windowStyle = maximised
    ? {
      // fullscreen — override position via inset
      position: "fixed",
      inset: "12px",
      width: "auto",
      height: "auto",
      maxHeight: "none",
      borderRadius: 12,
      pointerEvents: "all",
      x: 0, y: 0,       // reset drag offset
    }
    : {
      width: size.w,
      maxHeight: size.h ? size.h : "80vh",
      pointerEvents: "all",
      x: defaultPos?.x ?? 60,
      y: defaultPos?.y ?? 80,
    };

  return (
    <div
      ref={constraintsRef}
      style={{ position: "fixed", inset: 0, zIndex: 199, pointerEvents: "none" }}
    >
      <AnimatePresence>
        <motion.div
          key={panelKey}
          className={`float-window ${maximised ? "float-maximised" : ""}`}
          drag={!maximised}               // disable drag when fullscreen
          dragConstraints={constraintsRef}
          dragElastic={0.08}
          dragMomentum={false}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variants}
          style={windowStyle}
          whileDrag={!maximised ? { scale: 1.01, boxShadow: "0 40px 100px rgba(0,0,0,.8)" } : {}}
          // smooth transition when toggling max
          layout
          transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }}
        >
          {/* ── Title Bar ── */}
          <div className="float-titlebar">
            <div className="float-dots">
              <div className="float-dot dot-close" onClick={onClose} title="Close" />
              <div className="float-dot dot-min" onClick={() => { setMinimised(v => !v); setMaximised(false); }} title="Minimise" />
              <div className="float-dot dot-max" onClick={toggleMax} title={maximised ? "Restore" : "Maximise"} />
            </div>

            <span className="float-title">
              {maximised && "⛶  "}{title}
            </span>

            <div className="float-actions">
              {maximised && (
                <button className="float-icon-btn" onClick={toggleMax} title="Restore">⊡</button>
              )}
              <button className="float-icon-btn" onClick={onClose} title="Close">✕</button>
            </div>
          </div>

          {/* ── Body ── */}

          <AnimatePresence initial={false}>
            {!minimised && (
              <motion.div
                key="body"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                style={{ overflow: "hidden" }}
              >
                <div className="float-body">{children}</div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* ── Resize handle (hidden when maximised) ── */}
          {!maximised && (
            <div
              className="float-resize"
              title="Resize"
              onMouseDown={onResizeStart}
            >⌟</div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}