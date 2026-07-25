import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** The signature lime square — ReachWell's "." made a first-class object. */
export function Dot({
  className,
  size = 12,
  pulse = false,
}: {
  className?: string;
  size?: number;
  pulse?: boolean;
}) {
  if (pulse) {
    return (
      <motion.span
        aria-hidden
        className={cn("inline-block bg-volt", className)}
        style={{ width: size, height: size }}
        animate={{ opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={cn("inline-block bg-volt", className)}
      style={{ width: size, height: size }}
    />
  );
}
