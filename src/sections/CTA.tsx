import { motion } from "framer-motion";
import { Magnetic } from "@/components/Magnetic";
import { MaskLine } from "@/components/Reveal";

export function CTA() {
  return (
    <section
      id="contact"
      data-nav-light
      className="relative overflow-hidden bg-volt px-[5vw] py-32 text-ink md:py-48"
    >
      {/* oversized ink watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[4vw] bottom-[-6vw] select-none font-display text-[36vw] font-black leading-none text-ink/10"
      >
        rw.
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px]">
        <div className="mb-10 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.24em] text-ink/60">
          <span className="h-2 w-2 bg-ink" />
          Let’s talk
        </div>

        <h2 className="font-display text-[clamp(2.8rem,11vw,11rem)] font-black lowercase leading-[0.86] tracking-[-0.03em] text-ink">
          <MaskLine>let’s build</MaskLine>
          <MaskLine>something</MaskLine>
          <MaskLine>impossible</MaskLine>
          <MaskLine>to ignore.</MaskLine>
        </h2>

        <div className="mt-14 flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between">
          <Magnetic strength={0.35}>
            <a
              href="mailto:hello@reachwell.media"
              data-cursor
              className="group flex items-center gap-4 bg-ink px-9 py-5 font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-bone transition-colors hover:bg-ink-2"
            >
              Start scaling
              <motion.span
                className="inline-block h-2.5 w-2.5 bg-volt"
                animate={{ rotate: [0, 90, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </a>
          </Magnetic>

          <div className="font-mono text-sm uppercase tracking-[0.12em] text-ink/70">
            <div className="text-ink">hello@reachwell.media</div>
            <div className="mt-1">Booking Q3 2025 — 3 spots left</div>
          </div>
        </div>
      </div>
    </section>
  );
}
