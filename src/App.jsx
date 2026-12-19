import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumePage from "./components/ResumePage";
import Activities from "./components/Activities";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import BackToTop from "./components/BackToTop";
import { MotionFlagsProvider } from "./motion";

function App() {
  const [showResume, setShowResume] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <MotionFlagsProvider>
        {showResume ? (
          <AnimatePresence>
            <ResumePage onBack={() => setShowResume(false)} />
          </AnimatePresence>
        ) : (
          <div className="page-shell">
            <ScrollProgress />
            <Navbar onResumeClick={() => setShowResume(true)} />
            <main>
              <Hero onResumeClick={() => setShowResume(true)} />
              <Marquee />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Certifications />
              <Activities />
              <Contact />
            </main>
            <Footer />
            <CursorGlow />
            <BackToTop />
          </div>
        )}
      </MotionFlagsProvider>
    </MotionConfig>
  );
}

export default App;
