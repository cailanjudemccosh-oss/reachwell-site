import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLine } from "@/components/Reveal";

export function Showreel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // slow parallax on the video for depth
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      id="showreel"
      ref={ref}
      className="relative flex h-[86vh] items-center justify-center overflow-hidden"
    >
      <motion.video
        style={{ y, scale: 1.2 }}
        className="absolute inset-0 h-full w-full object-cover grayscale"
        autoPlay
        muted
        loop
        playsInline
        poster="https://picsum.photos/seed/rw-reel/1600/900"
      >
        <source
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
          type="video/mp4"
        />
      </motion.video>

      {/* brand duotone + darkening */}
      <div className="absolute inset-0 bg-volt/15 mix-blend-color" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,12,10,0.75) 0%, rgba(12,12,10,0.35) 45%, rgba(12,12,10,0.9) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1600px] px-[5vw]">
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.24em] text-bone-2">
          <span className="h-2 w-2 bg-volt" />
          The reel — 2025
        </div>
        <h2 className="mt-6 font-display text-[clamp(3rem,13vw,12rem)] font-black lowercase leading-[0.82] tracking-[-0.03em] text-bone">
          <MaskLine>we don’t do</MaskLine>
          <MaskLine>
            <span className="text-outline">forgettable</span>
          </MaskLine>
        </h2>
      </div>
    </section>
  );
}
