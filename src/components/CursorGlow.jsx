import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionFlags } from "../motion";

export default function CursorGlow() {
  const { parallax } = useMotionFlags();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const smoothX = useSpring(x, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!parallax) return undefined;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [parallax, x, y]);

  if (!parallax) return null;

  return <motion.div className="cursor-glow" aria-hidden="true" style={{ x: smoothX, y: smoothY }} />;
}
