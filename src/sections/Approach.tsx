import { FadeUp, MaskLine } from "@/components/Reveal";

const STEPS = [
  {
    n: "01",
    title: "signal",
    body: "We audit where your attention leaks and where it compounds — offer, funnel, creative, numbers. No fluff, just the map.",
  },
  {
    n: "02",
    title: "build",
    body: "Scroll-stopping creative and the funnels behind it, built as a system you own — not a one-off campaign that fades.",
  },
  {
    n: "03",
    title: "launch",
    body: "We put spend behind the winners, test relentlessly, and kill what doesn’t convert. Speed is the strategy.",
  },
  {
    n: "04",
    title: "compound",
    body: "Every week the machine gets sharper. Reach becomes revenue, revenue becomes reinvestment, and the curve bends up.",
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      className="relative border-t border-bone/10 bg-ink-2 px-[5vw] py-28 md:py-40"
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <div className="mb-5 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.24em] text-mute">
            <span className="h-2 w-2 bg-volt" />
            How we scale
          </div>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5.5rem)] font-black lowercase leading-[0.9] tracking-[-0.02em] text-bone">
            <MaskLine>a system,</MaskLine>
            <MaskLine>not a sprint</MaskLine>
          </h2>
          <FadeUp className="mt-8 max-w-md text-bone-2">
            Four moves, run on repeat. The order matters — each one only works
            because the last one did.
          </FadeUp>
        </div>

        <div>
          {STEPS.map((s, i) => (
            <FadeUp
              key={s.n}
              delay={i * 0.04}
              className="group grid grid-cols-[auto_1fr] gap-6 border-b border-bone/12 py-10 first:border-t md:gap-10"
            >
              <div className="flex items-start gap-3">
                <span className="h-3 w-3 translate-y-2 bg-volt transition-transform duration-500 group-hover:scale-150" />
                <span className="font-mono text-sm text-mute">{s.n}</span>
              </div>
              <div>
                <h3 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-black lowercase leading-none tracking-[-0.02em] text-bone">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-bone-2">
                  {s.body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
