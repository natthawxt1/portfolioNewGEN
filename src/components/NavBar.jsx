import { motion } from "framer-motion";
import { NAV_ITEMS } from "../data/portfolioData";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.5 } },
};
const btnVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 26 } },
};

export default function NavBar({ active, onChange }) {
  return (
    <motion.nav
      className="nav-grid"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {NAV_ITEMS.map(({ key, icon, label }) => (
        <motion.button
          key={key}
          className={`nav-btn ${active === key ? "active" : ""}`}
          variants={btnVariant}
          whileHover={{ y: -3, transition: { type: "spring", stiffness: 400 } }}
          whileTap={{ scale: 0.94 }}
          onClick={() => onChange(key)}
        >
          <span className="nav-icon">{icon}</span>
          {label}
          {active === key && (
            <motion.div
              className="nav-active-dot"
              layoutId="navDot"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
        </motion.button>
      ))}
    </motion.nav>
  );
}
