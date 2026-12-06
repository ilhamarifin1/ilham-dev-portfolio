
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

function Navbar({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

  useEffect(() => {
    const sections = menuItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.a
        href="#home"
        className="navbar-brand"
        onClick={closeMenu}
        whileHover={{ scale: 1.06 }}
        aria-label="Ilham.dev - Kembali ke Home"
      >
        Ilham.dev
      </motion.a>

      <div className="navbar-controls">
        <motion.button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          aria-label={
            theme === "dark"
              ? "Aktifkan tema terang"
              : "Aktifkan tema gelap"
          }
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </motion.button>

        <button
          className="hamburger"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
        </button>
      </div>

      <div className="menu desktop-menu">
        {menuItems.map((item, index) => {
          const id = item.toLowerCase();

          return (
            <motion.a
              key={item}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              aria-current={
                activeSection === id ? "location" : undefined
              }
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{
                scale: 1.1,
                color: "#c58f98",
              }}
            >
              {item}
            </motion.a>
          );
        })}
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {menuItems.map((item) => {
              const id = item.toLowerCase();

              return (
                <a
                  key={item}
                  href={`#${id}`}
                  className={activeSection === id ? "active" : ""}
                  aria-current={
                    activeSection === id ? "location" : undefined
                  }
                  onClick={closeMenu}
                >
                  {item}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
