import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "../data/constants";
import { useRevealVariants } from "../motion";
import Tilt from "./Tilt";

const traits = [
  "Business Dev",
  "Software Dev",
  "Detail-Oriented",
  "Marketing",
  "Counselling",
  "Problem Solver",
];

const infoCards = [
  { label: "Focus", value: "Business Development" },
  { label: "Also", value: "Software Developer" },
  { label: "Location", value: personalInfo.location },
];

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const { item, stagger } = useRevealVariants();
  const show = inView ? "show" : "hidden";

  return (
    <section id="about" className="section section--dark" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section-header depth-stage"
          variants={stagger}
          initial="hidden"
          animate={show}
        >
          <motion.span className="section-badge" variants={item}>Get to know me</motion.span>
          <motion.h2 className="section-title" variants={item}>
            About <span className="gradient-text">Me</span>
          </motion.h2>
        </motion.div>

        <div className="about-grid depth-stage">
          <motion.div
            className="about-cards depth-stage"
            variants={stagger}
            initial="hidden"
            animate={show}
          >
            {infoCards.map((card) => (
              <motion.div key={card.label} className="tilt-slot" variants={item}>
                <Tilt className="info-card" max={3.5} lift={8}>
                  <div>
                    <p className="info-card-label">{card.label}</p>
                    <p className="info-card-value">{card.value}</p>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={item} initial="hidden" animate={show}>
            <h3 className="about-subtitle">
              Technology meets <span className="gradient-text">strategy</span>
            </h3>
            <p className="about-bio">{personalInfo.bio}</p>

            <motion.div
              className="traits-grid depth-stage"
              variants={stagger}
              initial="hidden"
              animate={show}
            >
              {traits.map((label) => (
                <motion.div key={label} className="tilt-slot" variants={item}>
                  <Tilt className="trait-chip" max={3} lift={6}>
                    <span className="trait-label">{label}</span>
                  </Tilt>
                </motion.div>
              ))}
            </motion.div>

            <div className="about-actions">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                LinkedIn
              </a>
              <a href={`mailto:${personalInfo.email}`} className="btn-outline">
                Email Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
