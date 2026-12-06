
import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "motion/react";

import AnimatedTitle from "../components/AnimatedTitle";

const projects = [
  {
    id: 1,
    type: "PERSONAL WEBSITE",
    title: "Personal Portfolio",
    description:
      "Website portfolio pribadi untuk memperkenalkan diri, menampilkan keahlian, dan mendokumentasikan perjalanan saya di dunia web development.",
    technologies: ["React", "CSS", "JavaScript"],
    status: "Sedang Dikembangkan",
    number: "01",
    liveDemo: "",
    github: "",
  },
  {
    id: 2,
    type: "PRODUCTIVITY WEB APP",
    title: "Task Manager",
    description:
      "Aplikasi pengelolaan tugas untuk membantu pengguna mengatur aktivitas, memantau pekerjaan, dan menyelesaikan tugas dengan lebih terorganisir.",
    technologies: ["React", "JavaScript", "CSS"],
    status: "Akan Dikembangkan",
    number: "02",
    liveDemo: "",
    github: "",
  },
];

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Tutup modal"
            >
              ×
            </button>

            <span className="modal-number">
              PROJECT / {project.number}
            </span>

            <p className="project-type">{project.type}</p>
            <h2 id="modal-title">{project.title}</h2>
            <p className="modal-description">
              {project.description}
            </p>

            <h4>Teknologi yang Digunakan</h4>

            <div className="tech-list">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="modal-status">
              <span className="project-status">
                {project.status}
              </span>
            </div>

            <div className="project-actions">
              {project.liveDemo ? (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action primary"
                >
                  Live Demo ↗
                </a>
              ) : (
                <span className="project-action disabled">
                  Live Demo — Segera
                </span>
              )}

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action secondary"
                >
                  GitHub ↗
                </a>
              ) : (
                <span className="project-action disabled">
                  GitHub — Segera
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Projects() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const firstCardY = useTransform(
    scrollYProgress,
    [0, 1],
    [25, -25]
  );

  const secondCardY = useTransform(
    scrollYProgress,
    [0, 1],
    [-25, 25]
  );

  return (
    <section
      ref={sectionRef}
      className="content-section projects-section"
      id="projects"
    >
      <motion.p
        className="tag"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
      >
        MY RECENT WORK
      </motion.p>

      <AnimatedTitle text="Proyek Pilihan Saya" />

      <motion.p
        className="section-description"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        Setiap proyek adalah bagian dari proses belajar,
        bereksperimen, dan mengembangkan kemampuan saya
        di dunia web development.
      </motion.p>

      <div className="project-list">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="project-card"
            style={{
              y: index === 0 ? firstCardY : secondCardY,
            }}
            initial={{
              opacity: 0,
              x: -35,
              scale: 0.97,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            viewport={{
              once: false,
              amount: 0.2,
            }}
            transition={{
              duration: 0.65,
              delay: index * 0.18,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.015,
              transition: { duration: 0.25 },
            }}
            onClick={() => setSelectedProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                setSelectedProject(project);
              }
            }}
          >
            <div
              className={`project-visual ${
                index === 0
                  ? "portfolio-preview"
                  : "campus-preview"
              }`}
            >
              {index === 0 ? (
                <div className="preview-window">
                  <span></span>
                  <span></span>
                  <span></span>
                  <div className="preview-title">
                    Ilham.dev
                  </div>
                  <div className="preview-line"></div>
                  <div className="preview-line short"></div>
                  <div className="preview-button"></div>
                </div>
              ) : (
                <div className="campus-content">
                  <span>PRODUCTIVITY APP</span>
                  <h3>Task Manager</h3>
                  <div className="campus-circle">✓</div>
                </div>
              )}

              <span className="project-number">
                {project.number}
              </span>
            </div>

            <div className="project-info">
              <p className="project-type">
                {project.type}
              </p>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <span className="project-status">
                {project.status}
              </span>

              <p className="project-hint">
                Lihat detail proyek ↗
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
