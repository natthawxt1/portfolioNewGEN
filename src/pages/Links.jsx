import { motion } from "framer-motion";
import { LINKS } from "../data/portfolioData";

const grid = { hidden:{}, visible:{ transition:{ staggerChildren:0.07 } } };
const item = {
  hidden:{ opacity:0, scale:0.9 },
  visible:{ opacity:1, scale:1, transition:{ type:"spring", stiffness:340, damping:24 } },
};

export default function Links() {
  return (
    <motion.div className="links-grid" variants={grid} initial="hidden" animate="visible">
      {LINKS.map(({ icon, label, sub, href }) => (
        <motion.a
          key={label} href={href} className="link-card"
          target="_blank" rel="noreferrer"
          variants={item}
          whileHover={{ y:-3, scale:1.02 }}
          whileTap={{ scale:0.97 }}
        >
          <span className="link-icon">{icon}</span>
          <div>
            <div className="link-label">{label}</div>
            <div className="link-sub">{sub}</div>
          </div>
        </motion.a>
      ))}
    </motion.div>
  );
}
