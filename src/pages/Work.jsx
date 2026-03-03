import { motion } from "framer-motion";
import { PROJECTS } from "../data/portfolioData";

const list = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const card = {
  hidden: { opacity:0, x:-18 },
  visible: { opacity:1, x:0, transition:{ type:"spring", stiffness:300, damping:26 } },
};

export default function Work() {
  return (
    <motion.div className="projects-list" variants={list} initial="hidden" animate="visible">
      {PROJECTS.map(({ icon, name, desc, tags, url }) => (
        <motion.a
          key={name} href={url} className="project-card"
          target="_blank" rel="noreferrer"
          variants={card}
          whileHover={{ x:6 }}
          whileTap={{ scale:0.98 }}
        >
          <div className="project-icon">{icon}</div>
          <div className="project-info">
            <div className="project-name">{name}</div>
            <div className="project-desc">{desc}</div>
            <div className="project-tags">
              {tags.map(t => <span key={t} className="project-tag">{t}</span>)}
            </div>
          </div>
          <div className="project-arrow">→</div>
        </motion.a>
      ))}
    </motion.div>
  );
}
