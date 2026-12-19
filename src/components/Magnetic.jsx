import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionFlags } from "../motion";

// Gently pulls its child toward the pointer. Only active on fine-pointer desktops.
export default function Magnetic({ children, strength = 0.22, className = "" }) {
  const { parallax } = useMotionFlags();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.4 });

  const onMouseMove = (event) => {
    if (!parallax || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic${className ? ` ${className}` : ""}`}
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </motion.div>
  );
}
