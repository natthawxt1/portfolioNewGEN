import { motion } from "framer-motion";
import { PERSON, SKILLS } from "../data/portfolioData";

const list = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const row = { hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } };
const chip = { hidden: { opacity: 0, scale: 0.8, y: 8 }, visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 380, damping: 22 } } };

export default function About() {
  return (
    <motion.div variants={list} initial="hidden" animate="visible">

      {/* ── Profile header ── */}
      <motion.div className="about-header" variants={row}>
        <div className="avatar">{PERSON.avatar
          ? <img src={PERSON.avatar} alt={PERSON.name} className="avatar-img" />
          : PERSON.initials}</div>
        <div>
          <div className="about-name">{PERSON.name}</div>
          <div className="about-roles">
            {PERSON.roles.map(r => <span key={r} className="role-tag">{r}</span>)}
          </div>
        </div>
      </motion.div>

      {/* ── Bio ── */}
      <div className="about-bio">
        {PERSON.bio.map((line, i) => (
          <motion.p key={i} variants={row}>{line}</motion.p>
        ))}
      </div>

      {/* ── Divider ── */}
      <motion.div className="about-divider" variants={row} />

      {/* ── Skills ── */}
<motion.p className="about-section-label" variants={row}>
  Skills & Tools
</motion.p>

<div className="skill-categories">
  {SKILLS.map((group, gi) => (
    <motion.div
      key={group.category}
      className="skill-category"
      variants={row}
    >
      <p className="skill-category-label">{group.category}</p>
      <motion.div
        className="skills-grid"
        variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: gi * 0.1 } } }}
      >
        {group.items.map(({ icon, label, color }) => (
          <motion.div
            key={label}
            className="skill-chip"
            variants={chip}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.95 }}
            style={{ "--skill-color": color }}
          >
            <span className="skill-icon" dangerouslySetInnerHTML={{ __html: icon }} />
            {label}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  ))}
</div>
      </motion.div>
  );
}