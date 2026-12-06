
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import AnimatedTitle from "../components/AnimatedTitle";

function About() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    [-30, 30]
  );

  const reveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const interests = [
    "Web Development",
    "Problem Solving",
    "Continuous Learning",
  ];

  return (
    <section
      ref={sectionRef}
      className="content-section about-section"
      id="about"
    >
      <motion.p
        className="tag"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        GET TO KNOW ME
      </motion.p>

      <AnimatedTitle text="Tentang Saya" />

      <div className="about-container">
        <motion.div
          className="about-profile"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div
            className="profile-photo"
            style={{ y: photoY }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="/profile.jpg"
              alt="Foto Ilham Arifin"
            />
          </motion.div>

          <motion.p
            className="profile-caption"
            variants={reveal}
          >
            Aspiring Fullstack Developer
          </motion.p>
        </motion.div>

        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >
          <motion.h3 variants={reveal}>
            Halo, saya Ilham Arifin.
          </motion.h3>

          <motion.p variants={reveal}>
            Saya adalah seseorang yang tertarik dengan dunia
            teknologi, khususnya pengembangan website. Saat ini,
            saya sedang mengembangkan kemampuan di bidang
            frontend dan backend.
          </motion.p>

          <motion.p variants={reveal}>
            Bagi saya, belajar pemrograman bukan hanya tentang
            menulis kode, tetapi juga tentang memahami masalah,
            mencari solusi, dan mengubah ide menjadi sesuatu
            yang bisa digunakan.
          </motion.p>

          <motion.p variants={reveal}>
            Melalui berbagai proyek dan proses belajar,
            saya ingin terus berkembang menjadi Fullstack
            Developer yang mampu membangun aplikasi web
            modern, responsif, dan bermanfaat.
          </motion.p>

          <motion.div
            className="about-tags"
            variants={reveal}
          >
            {interests.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ y: -4, scale: 1.04 }}
                transition={{ duration: 0.2 }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
