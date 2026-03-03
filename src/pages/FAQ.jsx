import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "../data/portfolioData";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <div className="faq-list">
      {FAQS.map(({ q, a }, i) => (
        <motion.div
          key={i} className="faq-item"
          initial={{ opacity:0, x:-12 }}
          animate={{ opacity:1, x:0 }}
          transition={{ delay: i * 0.08, type:"spring", stiffness:300, damping:26 }}
        >
          <div className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
            {q}
            <motion.span
              className="faq-arrow"
              animate={{ rotate: open === i ? 180 : 0 }}
              transition={{ type:"spring", stiffness:400, damping:28 }}
            >▾</motion.span>
          </div>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height:0, opacity:0 }}
                animate={{ height:"auto", opacity:1 }}
                exit={{ height:0, opacity:0 }}
                transition={{ duration:0.28, ease:[0.4,0,0.2,1] }}
                style={{ overflow:"hidden" }}
              >
                <div style={{ padding:"12px 18px 16px", color:"var(--muted)", fontSize:13, lineHeight:1.7 }}>
                  {a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
