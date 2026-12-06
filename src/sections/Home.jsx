
import MagneticButton from "../components/MagneticButton";
import { motion } from "motion/react";

function Home() {
  return (
    <section className="hero" id="home">
      <motion.p
        className="tag"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        WELCOME TO MY PORTFOLIO
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.2,
          ease: "easeOut",
        }}
      >
        Halo, saya
        <br />
        <span className="highlight">Ilham Arifin.</span>
        <br />
        Aspiring Fullstack Developer.
      </motion.h1>

      <motion.p
        className="description"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Saya adalah seseorang yang memiliki ketertarikan
        pada dunia teknologi dan pengembangan web.
        Saat ini saya terus belajar membangun website
        yang modern, responsif, dan bermanfaat.
      </motion.p>

      <motion.div
        className="hero-buttons"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <MagneticButton
          className="main-button"
          href="#projects"
        >
          Lihat Proyek ↗
        </MagneticButton>

        <MagneticButton
          className="secondary-button"
          href="#contact"
        >
          Hubungi Saya
        </MagneticButton>
      </motion.div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      >
        <span></span>
        <p>SCROLL TO EXPLORE</p>
      </motion.div>
    </section>
  );
}

export default Home;
