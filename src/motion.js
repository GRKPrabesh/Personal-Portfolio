import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

const MotionFlagsContext = createContext({
  reduced: false,
  desktop: true,
  tilt: false,
  parallax: false,
  depth: false,
  float: false,
});

function readMatch(query) {
  return typeof window !== "undefined" && window.matchMedia(query).matches;
}

export function MotionFlagsProvider({ children }) {
  const reduce = useReducedMotion();
  const [desktop, setDesktop] = useState(() => readMatch("(min-width: 768px)"));
  const [fine, setFine] = useState(() => readMatch("(hover: hover) and (pointer: fine)"));

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      setDesktop(desktopMq.matches);
      setFine(fineMq.matches);
    };
    sync();
    desktopMq.addEventListener("change", sync);
    fineMq.addEventListener("change", sync);
    return () => {
      desktopMq.removeEventListener("change", sync);
      fineMq.removeEventListener("change", sync);
    };
  }, []);

  const reduced = reduce === true;
  const value = useMemo(
    () => ({
      reduced,
      desktop,
      tilt: desktop && fine && !reduced,
      parallax: desktop && fine && !reduced,
      depth: desktop && !reduced,
      float: desktop && !reduced,
    }),
    [reduced, desktop, fine]
  );

  return createElement(MotionFlagsContext.Provider, { value }, children);
}

export function useMotionFlags() {
  return useContext(MotionFlagsContext);
}

export function useRevealVariants() {
  const { reduced, depth } = useMotionFlags();

  return useMemo(() => {
    const still = {
      hidden: { opacity: 1, y: 0, rotateX: 0, z: 0 },
      show: { opacity: 1, y: 0, rotateX: 0, z: 0 },
    };
    const fade = {
      hidden: { opacity: 0, y: 12 },
      show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
    };
    const deep = {
      hidden: { opacity: 0, y: 16, rotateX: 6, z: -24 },
      show: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        z: 0,
        transition: { duration: 0.72, ease: EASE },
      },
    };

    return {
      item: reduced ? still : depth ? deep : fade,
      photo: reduced
        ? still
        : depth
          ? {
              hidden: { opacity: 0, rotateY: -8, z: -32 },
              show: {
                opacity: 1,
                rotateY: 0,
                z: 0,
                transition: { duration: 0.9, ease: EASE, delay: 0.08 },
              },
            }
          : fade,
      stagger: {
        hidden: {},
        show: {
          transition: {
            staggerChildren: reduced ? 0 : 0.08,
            delayChildren: reduced ? 0 : 0.04,
          },
        },
      },
    };
  }, [reduced, depth]);
}
