import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

export function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 2,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  useEffect(() => {
    if (!inView) return;
    const node = ref.current;
    if (!node) return;
    const fmt = (v: number) =>
      v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = prefix + fmt(to) + suffix;
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent =
          prefix + v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix, decimals, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  );
}
