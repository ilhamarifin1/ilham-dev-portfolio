
import { motion } from "motion/react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/ilhamarifin1" },
    { name: "Instagram", url: "https://instagram.com/silhxm/" },
    { name: "LinkedIn", url: "https://linkedin.com/" },
  ];

  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <div className="footer-content">
        <div className="footer-left">
          <motion.h3
            className="footer-brand"
            whileHover={{ color: "var(--olive)" }}
          >
            Ilham.dev
          </motion.h3>

          <p>
            Aspiring Fullstack Developer.
            <br />
            Terus belajar, berkembang, dan berkarya.
          </p>
        </div>

        <div className="footer-right">
          <span className="footer-social-title">
            TEMUKAN SAYA
          </span>

          <div className="footer-socials">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -4 }}
              >
                {social.name}
                <span> ↗</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {currentYear} Ilham.dev</span>
        <span>Made with React & passion.</span>
      </div>
    </motion.footer>
  );
}

export default Footer;
