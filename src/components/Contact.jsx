import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { personalInfo } from "../data/constants";
import { EASE, useRevealVariants } from "../motion";
import Tilt from "./Tilt";

const GithubIcon = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
);
const LinkedinIcon = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const MailIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const PinIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);

const socialLinks = [
  { name: "GitHub", href: personalInfo.github, Icon: GithubIcon },
  { name: "LinkedIn", href: personalInfo.linkedin, Icon: LinkedinIcon },
  { name: "Email", href: `mailto:${personalInfo.email}`, Icon: MailIcon },
];

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [loading, setLoading] = useState(false);

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { item, stagger } = useRevealVariants();
  const show = inView ? "show" : "hidden";

  // Success notices fade away on their own; errors stay until the next attempt.
  useEffect(() => {
    if (status.type !== "success") return undefined;
    const timer = setTimeout(() => setStatus({ type: "idle", text: "" }), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "idle", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setForm(EMPTY_FORM);
        setStatus({ type: "success", text: "Thanks! Your message has been sent. I'll get back to you soon." });
      } else {
        setStatus({ type: "error", text: data?.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ type: "error", text: "Couldn't reach the server. Please try again in a moment." });
    } finally {
      setLoading(false);
    }
  };

  const buttonLabel = loading ? "Sending…" : status.type === "success" ? "Message sent ✓" : "Send Message";

  return (
    <section id="contact" className="section section--dark" ref={ref}>
      <div className="container container--mid">
        <motion.div className="section-header depth-stage" variants={stagger} initial="hidden" animate={show}>
          <motion.span className="section-badge" variants={item}>Get in touch</motion.span>
          <motion.h2 className="section-title" variants={item}>
            Contact <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.p className="section-sub" variants={item}>
            Have a project in mind or just want to say hi? My inbox is always open.
          </motion.p>
        </motion.div>

        <div className="contact-grid depth-stage">
          <motion.div className="contact-info" variants={item} initial="hidden" animate={show}>
            <div className="tilt-slot">
              <Tilt className="card" max={3} lift={8}>
                <p className="card-label">Let&apos;s Connect</p>
                {[
                  { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: <MailIcon /> },
                  { label: "Location", value: personalInfo.location, href: null, icon: <PinIcon /> },
                ].map(({ label, value, href, icon }) => (
                  <div key={label} className="contact-row">
                    <div className="contact-icon-wrap">{icon}</div>
                    <div>
                      <p className="contact-row-label">{label}</p>
                      {href ? (
                        <a href={href} className="contact-row-value contact-row-link">{value}</a>
                      ) : (
                        <p className="contact-row-value">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </Tilt>
            </div>

            <div className="tilt-slot">
              <Tilt className="card contact-social-card" max={3} lift={8}>
                <p className="card-label">Find me on</p>
                <div className="social-row">
                  {socialLinks.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target={href.startsWith("mailto") ? "_self" : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="social-icon-btn"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </Tilt>
            </div>
          </motion.div>

          <motion.div variants={item} initial="hidden" animate={show}>
            <form onSubmit={handleSubmit} className="contact-form">
              {[
                { id: "name", label: "Your Name", type: "text", autoComplete: "name" },
                { id: "email", label: "Your Email", type: "email", autoComplete: "email" },
              ].map(({ id, label, type, autoComplete }) => (
                <div key={id} className="form-group">
                  <label htmlFor={id} className="form-label">{label}</label>
                  <input
                    id={id}
                    name={id}
                    type={type}
                    required
                    autoComplete={autoComplete}
                    value={form[id]}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              ))}

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  className="form-input form-textarea"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary btn-full"
                style={{ opacity: loading ? 0.75 : 1, cursor: loading ? "not-allowed" : "pointer" }}
              >
                {buttonLabel}
              </button>

              <AnimatePresence mode="wait" initial={false}>
                {status.text && (
                  <motion.p
                    key={status.type}
                    role="status"
                    aria-live="polite"
                    className={`form-status form-status--${status.type}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    {status.text}
                  </motion.p>
                )}
              </AnimatePresence>

              <p className="form-note">I&apos;ll get back to you as soon as possible.</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
