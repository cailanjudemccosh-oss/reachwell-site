import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A square cursor — the brand dot follows the pointer.
 * Grows into an outlined square over interactive elements.
 * Fine pointers only; keyboard/touch users keep the native cursor.
 */
export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 });

  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add("cursor-live");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      setActive(!!el.closest("a, button, [data-cursor]"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.classList.remove("cursor-live");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* trailing outline ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] border border-bone/70"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: active ? 46 : 26,
          height: active ? 46 : 26,
          opacity: active ? 1 : 0.5,
          rotate: active ? 45 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
      {/* precise volt dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[71] bg-volt mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: active ? 6 : 8, height: active ? 6 : 8 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
    </>
  );
}
