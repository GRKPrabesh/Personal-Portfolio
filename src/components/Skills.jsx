import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills, skillBars } from "../data/constants";
import { useRevealVariants } from "../motion";
import Tilt from "./Tilt";

function SkillBar({ name, level, delay, inView }) {
  return (
    <div className="skill-bar-row">
      <div className="skill-bar-header">
        <span className="skill-bar-name">{name}</span>
        <motion.span
          className="skill-bar-pct"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.15, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { item, stagger } = useRevealVariants();
  const show = inView ? "show" : "hidden";

  return (
    <section id="skills" ref={ref} className="section section--alt">
      <div className="container">
        <motion.div className="section-header depth-stage" variants={stagger} initial="hidden" animate={show}>
          <motion.span className="section-badge section-badge--cyan" variants={item}>
            What I work with
          </motion.span>
          <motion.h2 className="section-title" variants={item}>
            My <span className="gradient-text">Skills</span>
          </motion.h2>
        </motion.div>

        <div className="skills-grid">
          <motion.div className="tilt-slot" variants={item} initial="hidden" animate={show}>
            <Tilt className="card" max={3.5} lift={10}>
              <p className="card-label">Proficiency</p>
              {skillBars.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={0.15 + index * 0.08}
                  inView={inView}
                />
              ))}
            </Tilt>
          </motion.div>

          <motion.div className="skills-cats depth-stage" variants={stagger} initial="hidden" animate={show}>
            {skills.map((cat) => (
              <motion.div key={cat.category} className="tilt-slot" variants={item}>
                <Tilt className="skill-cat" max={3.5} lift={8}>
                  <p className="skill-cat-title">{cat.category}</p>
                  <div className="chip-row">
                    {cat.items.map((skill) => (
                      <span key={skill} className="chip">{skill}</span>
                    ))}
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
