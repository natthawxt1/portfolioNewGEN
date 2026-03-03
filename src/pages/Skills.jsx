import { motion } from "framer-motion";
import { SKILLS } from "../data/portfolioData";

const grid = { hidden: {}, visible: { transition: { staggerChildren: 0.045 } } };
const chip = {
  hidden:  { opacity: 0, scale: 0.8, y: 8 },
  visible: { opacity: 1, scale: 1,   y: 0, transition: { type: "spring", stiffness: 380, damping: 22 } },
};

export default function Skills() {
  return (
    <motion.div className="skills-grid" variants={grid} initial="hidden" animate="visible">
      {SKILLS.map(({ icon, label }) => (
        <motion.div
          key={label}
          className="skill-chip"
          variants={chip}
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* render SVG string safely */}
          <span
            className="skill-icon"
            dangerouslySetInnerHTML={{ __html: icon }}
          />
          {label}
        </motion.div>
      ))}
    </motion.div>
  );
}