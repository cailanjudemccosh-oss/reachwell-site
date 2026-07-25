import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { FadeUp, MaskLine } from "@/components/Reveal";

const SERVICES = [
  {
    id: "01",
    name: "paid acquisition",
    blurb: "Attention that pays for itself.",
    tags: ["Meta", "TikTok", "Google", "Creative testing"],
    img: "https://picsum.photos/seed/rw-acq/900/1100",
  },
  {
    id: "02",
    name: "content & creative",
    blurb: "Editors who make the scroll stop.",
    tags: ["Short-form", "UGC", "Motion", "Direction"],
    img: "https://picsum.photos/seed/rw-creative/900/1100",
  },
  {
    id: "03",
    name: "growth systems",
    blurb: "The backend that turns reach into revenue.",
    tags: ["Funnels", "CRO", "Automation", "Analytics"],
    img: "https://picsum.photos/seed/rw-systems/900/1100",
  },
  {
    id: "04",
    name: "brand & strategy",
    blurb: "Positioning that compounds.",
    tags: ["Positioning", "Identity", "Messaging"],
    img: "https://picsum.photos/seed/rw-brand/900/1100",
  },
];

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 250, damping: 26 });
  const y = useSpring(my, { stiffness: 250, damping: 26 });
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="services" className="relative px-[5vw] py-28 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.24em] text-mute">
              <span className="h-2 w-2 bg-volt" />
              What we do
            </div>
            <h2 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-black lowercase leading-[0.9] tracking-[-0.02em] text-bone">
              <MaskLine>four levers,</MaskLine>
              <MaskLine>one growth engine</MaskLine>
            </h2>
          </div>
          <FadeUp className="max-w-sm text-bone-2">
            We don’t sell deliverables. We build the machine that makes your
            brand bigger every month it runs.
          </FadeUp>
        </div>

        <div
          ref={containerRef}
          className="relative border-t border-bone/12"
          onMouseMove={(e) => {
            const r = containerRef.current!.getBoundingClientRect();
            mx.set(e.clientX - r.left);
            my.set(e.clientY - r.top);
          }}
        >
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              data-cursor
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="group relative grid grid-cols-1 gap-4 border-b border-bone/12 py-8 transition-colors duration-500 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10 md:py-10"
            >
              <span className="font-mono text-sm text-mute md:w-16">{s.id}</span>
              <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
                <h3 className="font-display text-[clamp(2rem,5.5vw,4.4rem)] font-black lowercase leading-none tracking-[-0.02em] text-bone transition-transform duration-500 group-hover:translate-x-3 md:group-hover:translate-x-6">
                  {s.name}
                </h3>
                <p className="text-bone-2 md:pb-2">{s.blurb}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 md:justify-end">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-bone/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-bone-2 transition-colors group-hover:border-volt/60 group-hover:text-bone"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {/* volt sweep on hover */}
              <span className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-volt transition-all duration-500 group-hover:w-full" />
            </div>
          ))}

          {/* floating cursor-follow preview */}
          <AnimatePresence>
            {active !== null && (
              <motion.div
                className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
                style={{ x, y, translateX: "-50%", translateY: "-50%" }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative h-[340px] w-[260px] overflow-hidden">
                  <img
                    src={SERVICES[active].img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale contrast-110"
                  />
                  <div className="absolute inset-0 bg-volt/25 mix-blend-color" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-bone/20" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
