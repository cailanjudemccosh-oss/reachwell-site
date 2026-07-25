import { motion } from "framer-motion";
import { MaskLine, FadeUp } from "@/components/Reveal";

type Project = {
  title: string;
  cat: string;
  metric: string;
  img: string;
  span: string;
  ratio: string;
};

const PROJECTS: Project[] = [
  {
    title: "Northwind",
    cat: "DTC skincare",
    metric: "+312% ROAS",
    img: "https://picsum.photos/seed/rw-work1/1200/900",
    span: "md:col-span-7",
    ratio: "aspect-[16/10]",
  },
  {
    title: "Halo Fitness",
    cat: "App / subscription",
    metric: "84k installs",
    img: "https://picsum.photos/seed/rw-work2/900/1000",
    span: "md:col-span-5",
    ratio: "aspect-[16/10] md:aspect-[4/5]",
  },
  {
    title: "Métier",
    cat: "Luxury fashion",
    metric: "5.1× revenue",
    img: "https://picsum.photos/seed/rw-work3/900/1000",
    span: "md:col-span-5",
    ratio: "aspect-[16/10] md:aspect-[4/5]",
  },
  {
    title: "Cadence Coffee",
    cat: "CPG / retail",
    metric: "18M organic views",
    img: "https://picsum.photos/seed/rw-work4/1200/900",
    span: "md:col-span-7",
    ratio: "aspect-[16/10]",
  },
];

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <FadeUp delay={(i % 2) * 0.08} className={p.span}>
      <a href="#contact" data-cursor className="group block">
        <div className={`relative overflow-hidden ${p.ratio}`}>
          <motion.img
            src={p.img}
            alt={`${p.title} — ${p.cat}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover grayscale transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-ink/20 transition-opacity duration-700 group-hover:opacity-0" />
          {/* metric chip */}
          <div className="absolute left-4 top-4 flex items-center gap-2 bg-ink/70 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 bg-volt" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone">
              {p.metric}
            </span>
          </div>
          {/* corner arrow */}
          <div className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center bg-volt opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="text-lg text-ink">↗</span>
          </div>
        </div>
        <div className="mt-5 flex items-baseline justify-between border-t border-bone/12 pt-4">
          <h3 className="font-display text-2xl font-black lowercase tracking-tight text-bone md:text-3xl">
            {p.title}
          </h3>
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
            {p.cat}
          </span>
        </div>
      </a>
    </FadeUp>
  );
}

export function Work() {
  return (
    <section id="work" className="px-[5vw] py-28 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.24em] text-mute">
              <span className="h-2 w-2 bg-volt" />
              Selected work
            </div>
            <h2 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-black lowercase leading-[0.9] tracking-[-0.02em] text-bone">
              <MaskLine>proof,</MaskLine>
              <MaskLine>not promises</MaskLine>
            </h2>
          </div>
          <FadeUp className="max-w-sm text-bone-2">
            A few brands we took from quietly good to impossible to ignore.
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
          {PROJECTS.map((p, i) => (
            <Card key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
