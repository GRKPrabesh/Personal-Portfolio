import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMotionFlags } from "../motion";

const SPRING = { stiffness: 150, damping: 26, mass: 0.45 };

export function useTilt(max = 4, lift = 12) {
  const { tilt } = useMotionFlags();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), SPRING);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), SPRING);
  const z = useSpring(0, SPRING);

  const onMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width || 1;
    const height = rect.height || 1;
    px.set((event.clientX - rect.left) / width - 0.5);
    py.set((event.clientY - rect.top) / height - 0.5);
    z.set(lift);
  };

  const onMouseLeave = () => {
    px.set(0);
    py.set(0);
    z.set(0);
  };

  if (!tilt) return {};

  return {
    onMouseMove,
    onMouseLeave,
    style: { rotateX, rotateY, z, transformStyle: "preserve-3d" },
  };
}

function tiltClass(className) {
  return className ? `tilt-surface ${className}` : "tilt-surface";
}

export default function Tilt({ className = "", style, children, max = 4, lift = 12, ...rest }) {
  const tilt = useTilt(max, lift);
  return (
    <motion.div
      {...rest}
      className={tiltClass(className)}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={{ ...style, ...tilt.style }}
    >
      {children}
    </motion.div>
  );
}

export function TiltLink({ className = "", style, children, max = 4, lift = 12, ...rest }) {
  const tilt = useTilt(max, lift);
  return (
    <motion.a
      {...rest}
      className={tiltClass(className)}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={{ ...style, ...tilt.style }}
    >
      {children}
    </motion.a>
  );
}
