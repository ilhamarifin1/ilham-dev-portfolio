
import { motion } from "motion/react";
import AnimatedTitle from "../components/AnimatedTitle";

function Skills() {
  const skillGroups = [
    {
      category: "01 / FRONTEND",
      description: "Membangun tampilan website yang modern dan responsif.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      color: "#c58f98",
    },
    {
      category: "02 / BACKEND",
      description: "Mempelajari pengembangan logika dan sisi server.",
      skills: ["Node.js"],
      color: "#91a9bb",
    },
    {
      category: "03 / TOOLS",
      description: "Mengelola kode dan mendukung proses pengembangan.",
      skills: ["Git"],
      color: "#92966b",
    },
  ];

  return (
    <section className="content-section skills-section" id="skills">
      <p className="tag">WHAT I CAN DO</p>

      <AnimatedTitle text="Keahlian Saya" />

      <p className="skills-description">
        Teknologi yang sedang saya pelajari dan gunakan
        dalam perjalanan pengembangan web.
      </p>

      <div className="skills-groups">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.category}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            whileHover={{ y: -7 }}
            style={{ "--skill-accent": group.color }}
          >
            <span className="skill-category">
              {group.category}
            </span>

            <h3>{group.category.split("/")[1]}</h3>

            <p>{group.description}</p>

            <div className="skills-list">
              {group.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.15 + skillIndex * 0.1,
                  }}
                  whileHover={{ scale: 1.08, y: -4 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
