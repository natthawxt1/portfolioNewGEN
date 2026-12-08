import { useEffect, useState } from "react";
import "../styles/typing-name.css";

// Types the name slowly, holds, deletes, then types again (loop).
// Hover adds a neon purple glow.
export default function TypingName({ text, type = 170, erase = 70, hold = 2800, gap = 600, startAfter = 800 }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    let i = 0, dir = 1, t;
    const tick = () => {
      i += dir; setN(i);
      if (dir > 0 && i >= text.length) { dir = -1; t = setTimeout(tick, hold); return; }
      if (dir < 0 && i <= 0) { dir = 1; t = setTimeout(tick, gap); return; }
      const jitter = dir > 0 ? Math.random() * 60 : 0;   // feels like a person typing
      t = setTimeout(tick, (dir > 0 ? type : erase) + jitter);
    };
    t = setTimeout(tick, startAfter);
    return () => clearTimeout(t);
  }, [text, type, erase, hold, gap, startAfter]);

  return (
    <span className="tn" aria-label={text}>
      <span className="tn-ghost" aria-hidden="true">{text}</span>
      <span className="tn-live" aria-hidden="true">
        <span className="tn-text">{text.slice(0, n)}</span>
        <span className="tn-cursor" />
      </span>
    </span>
  );
}
