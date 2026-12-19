import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from "framer-motion";
import { personalInfo } from "../data/constants";
import heroPhoto from "../assets/profile.jfif";
import { EASE, useMotionFlags, useRevealVariants } from "../motion";
import Magnetic from "./Magnetic";

function Counter({ to, duration = 1.6 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const num = parseInt(to, 10);
    if (Number.isNaN(num)) {
      setCount(to);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(num);
      return;
    }
    let start = 0;
    const step = Math.ceil(num / (duration * 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count}</span>;
}

// Reveals each word from behind a mask, one after another.
function WordReveal({ text, delay = 0 }) {
  const { reduced } = useMotionFlags();
  if (reduced) return text;

  const words = text.split(" ");
  return words.map((word, index) => (
    <span key={`${word}-${index}`} className="word-mask">
      <motion.span
        className="word-inner"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: delay + index * 0.09 }}
      >
        {word}
      </motion.span>
      {index < words.length - 1 ? " " : null}
    </span>
  ));
}

const floatTransition = { duration: 8, repeat: Infinity, ease: "easeInOut" };

const stats = [
  { num: "5+", label: "Projects Built" },
  { num: "2+", label: "Years Learning" },
  { num: "3", label: "Certifications" },
];

export default function Hero({ onResumeClick }) {
  const flags = useMotionFlags();
  const { item, stagger, photo } = useRevealVariants();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (flags.reduced) {
      setDisplayed(personalInfo.taglines[0]);
      return undefined;
    }
    const word = personalInfo.taglines[currentIdx];
    let timer;
    if (!isDeleting && displayed.length < word.length) {
      timer = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 75);
    } else if (!isDeleting && displayed.length === word.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      setIsDeleting(false);
      setCurrentIdx((prev) => (prev + 1) % personalInfo.taglines.length);
    }
    return () => clearTimeout(timer);
  }, [displayed, isDeleting, currentIdx, flags.reduced]);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -36]), {
    stiffness: 70,
    damping: 26,
    mass: 0.6,
  });

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const follow = { stiffness: 46, damping: 20, mass: 0.75 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [4.5, -4.5]), follow);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), follow);
  const backX = useSpring(useTransform(px, [-0.5, 0.5], [10, -10]), follow);
  const backY = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), follow);
  const markX = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), follow);
  const markY = useSpring(useTransform(py, [-0.5, 0.5], [-10, 10]), follow);

  useEffect(() => {
    if (!flags.parallax) {
      px.set(0);
      py.set(0);
    }
  }, [flags.parallax, px, py]);

  const onPointerMove = (event) => {
    if (!flags.parallax || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const go = (selector) => {
    document.querySelector(selector)?.scrollIntoView({
      behavior: flags.reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="hero-section"
      ref={heroRef}
      onMouseMove={onPointerMove}
      onMouseLeave={onPointerLeave}
    >
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-wash hero-wash--peach" />
        <div className="hero-wash hero-wash--sky" />
        <div className="hero-grid" />
      </div>

      <div className="hero-container">
        <div className="hero-layout depth-stage">
          <motion.div className="hero-text depth-stage" variants={stagger} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="hero-badge">
                <span className="hero-badge-dot" />
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1 className="hero-title" variants={item}>
              <WordReveal text="Hi, I'm" delay={0.15} />
              <br />
              <span className="hero-name">
                <WordReveal text="Prabesh Kattel" delay={0.35} />
              </span>
            </motion.h1>

            <motion.div className="hero-typewriter" variants={item}>
              {flags.reduced ? (
                <span className="tw-text">{personalInfo.taglines.join(" · ")}</span>
              ) : (
                <>
                  <span className="tw-bracket">{"<"}</span>
                  <span className="tw-text">{displayed}</span>
                  <span className="tw-cursor" />
                  <span className="tw-bracket">{" />"}</span>
                </>
              )}
            </motion.div>

            <motion.p className="hero-desc" variants={item}>
              Software Engineering student passionate about data analysis, full-stack development, and building things that matter.
            </motion.p>

            <motion.div className="hero-buttons" variants={item}>
              <Magnetic>
                <button type="button" className="btn-primary" onClick={() => go("#projects")}>
                  View My Work
                </button>
              </Magnetic>
              <button type="button" className="btn-resume" onClick={onResumeClick}>
                Resume
              </button>
              <Magnetic>
                <button type="button" className="btn-outline" onClick={() => go("#contact")}>
                  Contact Me
                </button>
              </Magnetic>
            </motion.div>

            <motion.div className="hero-stats" variants={item}>
              {stats.map(({ num, label }) => (
                <div key={label} className="hero-stat">
                  <p className="hero-stat-num">
                    <Counter to={num.replace("+", "")} />
                    {num.includes("+") ? "+" : ""}
                  </p>
                  <p className="hero-stat-label">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="hero-visual" variants={photo} initial="hidden" animate="show">
            <motion.div className="hero-depth" style={flags.depth ? { y: scrollY } : undefined}>
              <motion.div
                className="hero-float"
                animate={flags.float ? { y: [0, -8, 0] } : { y: 0 }}
                transition={flags.float ? floatTransition : { duration: 0.3, ease: EASE }}
              >
                <motion.div
                  className="hero-assembly"
                  style={
                    flags.parallax
                      ? { rotateX, rotateY, transformStyle: "preserve-3d" }
                      : { transformStyle: "preserve-3d" }
                  }
                >
                  <motion.div
                    className="hero-layer hero-layer--back"
                    aria-hidden="true"
                    style={flags.parallax ? { x: backX, y: backY } : undefined}
                  >
                    <div className="hero-plane hero-plane--back" />
                  </motion.div>

                  <div className="hero-layer hero-layer--frame">
                    <div className="hero-frame">
                      <div className="hero-frame-clip">
                        <img
                          src={heroPhoto}
                          alt="Prabesh Kattel"
                          className="hero-frame-img"
                          draggable="false"
                        />
                      </div>
                    </div>
                  </div>

                  <motion.div
                    className="hero-layer hero-layer--mark"
                    aria-hidden="true"
                    style={flags.parallax ? { x: markX, y: markY } : undefined}
                  >
                    <div className="hero-mark">PK</div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero-scroll"
        initial={flags.reduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: flags.reduced ? 0 : 1.1, duration: 0.6, ease: EASE }}
      >
        <span className="hero-scroll-label">scroll</span>
        <div className="hero-scroll-line" />
      </motion.div>
    </section>
  );
}
