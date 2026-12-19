import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { experiences } from "../data/constants";
import { EASE, useRevealVariants } from "../motion";
import Tilt from "./Tilt";

const orgLogos = [
  { test: /khaalisisi/i, src: "/logos/khaalisisi.png" },
  { test: /national school of sciences/i, src: "/logos/nss.png" },
  { test: /patan college/i, src: "/logos/pcps.png" },
];

function logoFor(organization) {
  return orgLogos.find((entry) => entry.test.test(organization))?.src ?? null;
}

const dotVariants = {
  hidden: { opacity: 0, scale: 0.86 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } },
};

const lineVariants = {
  hidden: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: 0.6, ease: EASE } },
};

function TimelineItem({ item, isLast }) {
  const isWork = item.type === "work";
  return (
    <div className="timeline-item">
      <div className="timeline-track">
        <motion.div
          className={`timeline-dot${isWork ? " timeline-dot--work" : " timeline-dot--edu"}`}
          variants={dotVariants}
        >
          <img
            className="timeline-logo"
            src={logoFor(item.organization)}
            alt=""
          />
        </motion.div>
        {!isLast && (
          <motion.div className="timeline-line" variants={lineVariants} style={{ transformOrigin: "top center" }} />
        )}
      </div>

      <div className="timeline-body" style={{ paddingBottom: isLast ? 0 : 28 }}>
        <div className="tilt-slot">
          <Tilt className="timeline-card" max={3.5} lift={8}>
            <div className="timeline-card-header">
              <div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-org">{item.organization}</p>
              </div>
              <div className="timeline-meta">
                <span className="timeline-period">{item.period}</span>
                <p className="timeline-location">{item.location}</p>
              </div>
            </div>
            <p className="timeline-desc">{item.description}</p>
          </Tilt>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const timelineRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { item, stagger } = useRevealVariants();
  const show = inView ? "show" : "hidden";

  // The rail fills in step with scrolling through the timeline.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const railFill = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4, restDelta: 0.001 });

  return (
    <section id="experience" className="section section--alt" ref={ref}>
      <div className="container container--narrow">
        <motion.div className="section-header depth-stage" variants={stagger} initial="hidden" animate={show}>
          <motion.span className="section-badge" variants={item}>My journey</motion.span>
          <motion.h2 className="section-title" variants={item}>
            Experience &amp; <span className="gradient-text">Education</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="depth-stage timeline-wrap"
          ref={timelineRef}
          variants={stagger}
          initial="hidden"
          animate={show}
        >
          <div className="timeline-rail" aria-hidden="true">
            <motion.div className="timeline-rail-fill" style={{ scaleY: railFill }} />
          </div>

          {experiences.map((entry, index) => (
            <motion.div key={`${entry.title}-${index}`} variants={item} style={{ transformStyle: "preserve-3d" }}>
              <TimelineItem item={entry} isLast={index === experiences.length - 1} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
