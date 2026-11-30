import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      !window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.innerWidth >= 1024
    );
  });
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target;
      const interactive = target?.closest?.("a, button, [role='button'], input, textarea");
      setHovered(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[120] rounded-full border transition-[width,height,border-color,background-color] duration-200"
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
        width: hovered ? 38 : 22,
        height: hovered ? 38 : 22,
        borderColor: hovered ? "rgba(34, 211, 238, 0.7)" : "rgba(148, 163, 184, 0.35)",
        backgroundColor: hovered ? "rgba(34, 211, 238, 0.08)" : "transparent",
      }}
    />
  );
}
