import { motion, type Variants } from "framer-motion";
import { ReachCanvas } from "@/components/ReachCanvas";
import { Magnetic } from "@/components/Magnetic";
import { scrollToId } from "./Nav";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hide: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};
const rise: Variants = {
  hide: { y: "118%" },
  show: { y: 0, transition: { duration: 1, ease: EASE } },
};
const fade: Variants = {
  hide: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span variants={rise} className="block">
        {children}
      </motion.span>
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-[5vw] pb-16 pt-28"
    >
      <ReachCanvas className="absolute inset-0 h-full w-full" />
      {/* vignette so type stays legible over the network */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 40%, transparent 30%, rgba(12,12,10,0.55) 70%, rgba(12,12,10,0.92) 100%)",
        }}
      />

      <motion.div
        variants={container}
        initial="hide"
        animate={ready ? "show" : "hide"}
        className="relative z-10 mx-auto w-full max-w-[1600px]"
      >
        <motion.div
          variants={fade}
          className="mb-8 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.24em] text-bone-2"
        >
          <span className="inline-block h-2.5 w-2.5 bg-volt" />
          Scaling agency — for brands done being a secret
        </motion.div>

        <h1 className="font-display text-[clamp(2.9rem,11.5vw,11rem)] font-black lowercase tracking-[-0.03em] text-bone">
          <Line>we make brands</Line>
          <Line>
            <span className="text-outline-volt">impossible</span>
          </Line>
          <Line>
            <span className="inline-flex items-baseline">
              to scroll past
              <motion.span
                className="ml-[0.12em] inline-block bg-volt"
                style={{ width: "0.16em", height: "0.16em" }}
                initial={{ scale: 0 }}
                animate={ready ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 1.1, duration: 0.5, ease: EASE }}
              />
            </span>
          </Line>
        </h1>

        <div className="mt-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <motion.p
            variants={fade}
            className="max-w-xl text-lg leading-relaxed text-bone-2"
          >
            A growth studio for founders who are done being the internet’s
            best-kept secret. Paid acquisition, scroll-stopping creative, and the
            systems that turn reach into revenue.
          </motion.p>

          <motion.div variants={fade} className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.4}>
              <button
                onClick={() => scrollToId("#contact")}
                data-cursor
                className="group flex items-center gap-3 bg-bone px-7 py-4 font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-volt"
              >
                Start scaling
                <span className="inline-block h-2 w-2 bg-ink transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </Magnetic>
            <button
              onClick={() => scrollToId("#work")}
              data-cursor
              className="group flex items-center gap-3 border border-bone/25 px-7 py-4 font-mono text-[13px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-bone"
            >
              <span className="inline-block h-2 w-2 bg-volt" />
              See the work
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        variants={fade}
        initial="hide"
        animate={ready ? "show" : "hide"}
        className="relative z-10 mx-auto mt-16 flex w-full max-w-[1600px] items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-mute"
      >
        <span className="relative h-8 w-px overflow-hidden bg-bone/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-volt"
            animate={{ y: [-12, 32] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        Scroll to scale
      </motion.div>
    </section>
  );
}
