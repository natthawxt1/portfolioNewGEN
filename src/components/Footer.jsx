import { motion } from "framer-motion";
import { SOCIALS, PERSON } from "../data/portfolioData";

export default function Footer() {
  return (
    <>
      <motion.div
        className="social-bar"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        {SOCIALS.map(({ icon, href, label }) => (
          <motion.a
            key={label}
            href={href}
            className="social-btn"
            aria-label={label}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            dangerouslySetInnerHTML={{__html:icon}}
          >
          </motion.a>
        ))}
      </motion.div>
      <motion.p
        className="copyright"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        © {PERSON.year} {PERSON.firstName} · Built with passion
      </motion.p>
    </>
  );
}
