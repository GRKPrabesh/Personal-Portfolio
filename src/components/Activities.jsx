import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { activities } from "../data/constants";
import { EASE, useMotionFlags, useRevealVariants } from "../motion";
import Tilt from "./Tilt";

import trainingImg from "../assets/training.png";
import leoDistrictImg from "../assets/Leo Club District Council Meeting Dhulikhel.jpg";
import leoDentalImg from "../assets/Leo Club Free Dental Camp by Dreamers.jpg";
import aceSpectrumImg from "../assets/Ace Spectrum 2024.jpeg";

const imageMap = {
  training: trainingImg,
  leoDistrict: leoDistrictImg,
  leoDental: leoDentalImg,
  aceSpectrum: aceSpectrumImg,
};

function ActivityCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const { reduced } = useMotionFlags();
  const img = imageMap[item.imageKey];

  return (
    <Tilt className="activity-card" max={4} lift={12}>
      <div className="activity-img-wrap">
        <img src={img} alt={item.title} className="activity-img" />
        <div className="activity-img-overlay" />
        <span className="activity-tag">{item.tag}</span>
      </div>

      <div className="activity-body">
        <div className="activity-date">{item.date}</div>
        <h3 className="activity-title">{item.title}</h3>

        <AnimatePresence initial={false} mode="wait">
          {expanded ? (
            <motion.p
              className="activity-desc"
              key="full"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
            >
              {item.description}
            </motion.p>
          ) : (
            <motion.p
              className="activity-desc activity-desc--clamp"
              key="short"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.2, ease: EASE }}
            >
              {item.description}
            </motion.p>
          )}
        </AnimatePresence>

        <button type="button" className="activity-toggle" onClick={() => setExpanded((open) => !open)}>
          {expanded ? "Show less" : "Read more"}
        </button>
      </div>
    </Tilt>
  );
}

export default function Activities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { item, stagger } = useRevealVariants();
  const show = inView ? "show" : "hidden";

  return (
    <section id="activities" className="section section--alt" ref={ref}>
      <div className="container">
        <motion.div className="section-header depth-stage" variants={stagger} initial="hidden" animate={show}>
          <motion.span className="section-badge" variants={item}>Beyond the screen</motion.span>
          <motion.h2 className="section-title" variants={item}>
            Activities &amp; <span className="gradient-text">Engagements</span>
          </motion.h2>
          <motion.p className="section-sub" variants={item}>
            Community involvement, leadership, and knowledge-sharing initiatives I have been part of.
          </motion.p>
        </motion.div>

        <motion.div className="activities-grid depth-stage" variants={stagger} initial="hidden" animate={show}>
          {activities.map((activity) => (
            <motion.div key={activity.title} className="tilt-slot" variants={item}>
              <ActivityCard item={activity} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
