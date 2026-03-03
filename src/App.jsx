import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import "./styles/globals.css";
import "./styles/layout.css";
import "./styles/components.css";

import Background  from "./components/Background";
import Hero    from "./components/Hero";
import NavBar  from "./components/NavBar";
import Footer  from "./components/Footer";
import FloatWindow from "./components/FloatWindow";
import ThemeToggle from "./components/ThemeToggle";

import About   from "./pages/About";
import Skills  from "./pages/Skills";
import Work    from "./pages/Work";
import Links   from "./pages/Links";
import FAQ     from "./pages/FAQ";
import Contact from "./pages/Contact";

const PAGES = { about: About, skills: Skills, work: Work, links: Links, faq: FAQ, contact: Contact };

const SPAWN_OFFSETS = {
  about:   { x: 40,  y: 60  },
  skills:  { x: 80,  y: 80  },
  work:    { x: 55,  y: 100 },
  links:   { x: 70,  y: 70  },
  faq:     { x: 45,  y: 90  },
  contact: { x: 60,  y: 80  },
};

export default function App() {
  const [mode, setMode] = useState("light");
  const [openWindows, setOpenWindows] = useState({});
  const [zOrder, setZOrder] = useState([]);

  const openPanel = (key) => {
    setOpenWindows(prev => ({ ...prev, [key]: true }));
    setZOrder(prev => [...prev.filter(k => k !== key), key]);
  };

  const closePanel = (key) => {
    setOpenWindows(prev => ({ ...prev, [key]: false }));
    setZOrder(prev => prev.filter(k => k !== key));
  };

  const bringToFront = (key) => {
    setZOrder(prev => [...prev.filter(k => k !== key), key]);
  };

  return (
    <div className="portfolio">
      <Background theme={mode} />
      <ThemeToggle />

      

      <motion.main
        className="main-card"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.05 }}
      >
        <Hero />
        <NavBar active={null} onChange={openPanel} />
      </motion.main>

      <div className="portfolio-footer">
        <Footer />
      </div>

      <AnimatePresence>
        {Object.entries(openWindows).map(([key, isOpen]) => {
          if (!isOpen) return null;
          const PageComponent = PAGES[key];
          const zIndex = 200 + zOrder.indexOf(key);

          return (
            <div
              key={key}
              style={{ position: "fixed", inset: 0, zIndex, pointerEvents: "none" }}
              onMouseDown={() => bringToFront(key)}
            >
              <FloatWindow
                panelKey={key}
                onClose={() => closePanel(key)}
                defaultPos={SPAWN_OFFSETS[key]}
              >
                <PageComponent />
              </FloatWindow>
            </div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
