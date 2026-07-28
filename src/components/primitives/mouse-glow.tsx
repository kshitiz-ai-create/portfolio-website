"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** A soft cyan glow that follows the cursor across the page (desktop only). */
export function MouseGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 25, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 25, mass: 0.6 });

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch) return;

    function move(e: MouseEvent) {
      x.set(e.clientX - 300);
      y.set(e.clientY - 300);
    }
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[-1] h-[600px] w-[600px] rounded-full opacity-40 blur-[120px]"
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, rgba(110,231,255,0.18) 0%, transparent 60%)",
      }}
    />
  );
}
