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
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.38 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.38 });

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

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[120] rounded-full border transition-[width,height,border-color,background-color,box-shadow] duration-200"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: pressed ? 28 : hovered ? 42 : 24,
          height: pressed ? 28 : hovered ? 42 : 24,
          borderColor: hovered
            ? "rgba(0, 229, 255, 0.85)"
            : "rgba(0, 229, 255, 0.4)",
          backgroundColor: hovered
            ? "rgba(0, 229, 255, 0.1)"
            : "rgba(0, 229, 255, 0.02)",
          boxShadow: hovered
            ? "0 0 22px rgba(0, 229, 255, 0.35)"
            : "0 0 10px rgba(0, 229, 255, 0.12)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[121] w-1.5 h-1.5 rounded-full bg-[#00e5ff]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: hovered ? 0.95 : 0.65,
        }}
      />
    </>
  );
}
