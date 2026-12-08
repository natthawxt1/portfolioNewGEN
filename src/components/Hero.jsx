import { motion } from "framer-motion";
import { PERSON } from "../data/portfolioData";
import TypingName from "./TypingName";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 28 } },
};

export default function Hero() {
  return (
    <motion.div
      className="hero-section"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <motion.p className="greeting" variants={item}>
        ✦ Welcome to my portfolio ✦
      </motion.p>
      <motion.h1 className="hero-name" variants={item}>
        Hi, I'm <TypingName text={PERSON.firstName} />
      </motion.h1>
      <motion.p className="hero-tagline" variants={item}>
        {PERSON.tagline}
      </motion.p>
    </motion.div>
  );
}
