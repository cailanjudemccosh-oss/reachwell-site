import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";

/**
 * Cinematic entrance: counter climbs, the "rw." mark assembles,
 * then the panel lifts to reveal the site.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setTimeout(() => {
          setExit(true);
          onDone(); // reveal the hero as the panel lifts
        }, 250);
      },
    });
    return () => controls.stop();
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-[5vw] py-8"
      initial={{ y: 0 }}
      animate={exit ? { y: "-101%" } : { y: 0 }}
      transition={{ duration: 0.85, ease: [0.83, 0, 0.17, 1] }}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
        <span>ReachWell Media</span>
        <span>Scaling / est. 2025</span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <div className="flex items-end">
          {"rw".split("").map((c, i) => (
            <motion.span
              key={c}
              className="font-display text-[16vw] font-black leading-[0.8] text-bone md:text-[11vw]"
              initial={{ y: "60%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.12 }}
            >
              {c}
            </motion.span>
          ))}
          <motion.span
            className="mb-[2.4vw] ml-[1.2vw] block bg-volt"
            style={{ width: "3vw", height: "3vw" }}
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          />
        </div>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
          Loading experience
        </div>
        <div className="flex flex-[0_0_60%] items-center gap-4">
          <div className="relative h-px flex-1 bg-bone/15">
            <motion.div
              className="absolute inset-y-0 left-0 bg-volt"
              style={{ width: `${count}%` }}
            />
          </div>
          <div className="w-[3ch] text-right font-mono text-sm text-bone">{count}</div>
        </div>
      </div>
    </motion.div>
  );
}
