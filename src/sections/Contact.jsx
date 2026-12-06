
import { useState } from "react";
import { motion } from "motion/react";
import AnimatedTitle from "../components/AnimatedTitle";

function Contact() {
  const [status, setStatus] = useState("idle");

  const formAnimation = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/mjyrvawg",
        {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        }
      );

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="content-section contact-section" id="contact">
      <motion.p
        className="tag"
        variants={formAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
      >
        GET IN TOUCH
      </motion.p>

      <AnimatedTitle text="Hubungi Saya" />

      <motion.p
        className="section-description"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        Punya ide, pertanyaan, atau ingin berdiskusi?
        Saya terbuka untuk terhubung dan bertukar pikiran.
      </motion.p>

      <div className="contact-container">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <span className="contact-label">LET'S CONNECT</span>

          <h3>
            Mari mulai
            <br />
            sebuah percakapan.
          </h3>

          <p>
            Saya senang bertemu dengan orang baru,
            berbagi ide, dan belajar hal-hal baru
            seputar teknologi.
          </p>

          <div className="contact-note">
            <span className="contact-dot"></span>
            <span>Terbuka untuk terhubung</span>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          <motion.label variants={formAnimation}>
            Nama
            <input
              type="text"
              name="name"
              placeholder="Masukkan nama kamu"
              required
            />
          </motion.label>

          <motion.label variants={formAnimation}>
            Email
            <input
              type="email"
              name="email"
              placeholder="Masukkan alamat email"
              required
            />
          </motion.label>

          <motion.label variants={formAnimation}>
            Pesan
            <textarea
              name="message"
              placeholder="Ceritakan sesuatu..."
              rows="5"
              required
            />
          </motion.label>

          <motion.button
            type="submit"
            disabled={status === "sending"}
            variants={formAnimation}
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            {status === "sending"
              ? "Mengirim..."
              : "Kirim Pesan ↗"}
          </motion.button>

          {status === "success" && (
            <p className="form-success" role="status">
              Pesan berhasil dikirim. Terima kasih!
            </p>
          )}

          {status === "error" && (
            <p className="form-error" role="alert">
              Pesan gagal dikirim. Silakan coba lagi.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
