import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { scrollToSection } from "../utils";

const navItems = ["About", "Services", "Portfolio", "Contact"];

const sectionMap = {
  "About": "about",
  "Services": "services",
  "Portfolio": "portfolio",
  "Contact": "contact"
};

export default function Navbar() {
  const [active, setActive] = useState("About");
  const [scrolled, setScrolled] = useState(false);

  const getCurrentSection = () => {
    const sections = Object.values(sectionMap);
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(sections[i]);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          return navItems[i];
        }
      }
    }
    return "About"; // Default to first section
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const currentSection = getCurrentSection();
      setActive(currentSection);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50
        ${scrolled ? "py-2 px-6" : "py-3 px-8"}
        bg-white/70 backdrop-blur-2xl
        shadow-[0_20px_60px_rgba(0,0,0,0.12)]
        rounded-full flex items-center gap-6
        transition-all duration-300`}
    >
      {/* Logo */}
      <motion.span
        whileHover={{ scale: 1.05 }}
        className="font-extrabold text-xl tracking-tight"
      >
        Ghost
      </motion.span>

      {/* Menu */}
      <div className="relative flex items-center gap-2">
        <AnimatePresence>
          {navItems.map((item) => (
            <motion.button
              key={item}
              onClick={() => {
                setActive(item);
                scrollToSection(sectionMap[item]);
              }}
              className="relative px-4 py-2 text-sm font-medium text-zinc-700"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              {active === item && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute inset-0 rounded-full
                             bg-black/90"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              <span
                className={`relative z-10 ${
                  active === item ? "text-white" : ""
                }`}
              >
                {item}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

