import { CountUp } from "@/components/CountUp";
import { FadeUp } from "@/components/Reveal";

const STATS = [
  { to: 4.2, decimals: 1, suffix: "×", label: "avg. return on ad spend" },
  { to: 180, suffix: "M+", label: "views generated" },
  { to: 42, label: "brands scaled" },
  { to: 3.1, decimals: 1, suffix: "×", label: "revenue in 90 days" },
];

export function Stats() {
  return (
    <section className="border-t border-bone/10 px-[5vw] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-8 gap-y-14 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.08}>
            <div className="flex items-start">
              <span className="mr-3 mt-3 h-2.5 w-2.5 shrink-0 bg-volt" />
              <div>
                <div className="font-display text-[clamp(2.8rem,7vw,5.5rem)] font-black leading-none tracking-[-0.03em] text-bone">
                  <CountUp
                    to={s.to}
                    decimals={s.decimals ?? 0}
                    suffix={s.suffix ?? ""}
                  />
                </div>
                <div className="mt-4 font-mono text-[12px] uppercase leading-relaxed tracking-[0.14em] text-mute">
                  {s.label}
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
