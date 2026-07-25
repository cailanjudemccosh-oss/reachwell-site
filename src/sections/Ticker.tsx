import { Marquee } from "@/components/Marquee";

const WORDS = [
  "paid acquisition",
  "short-form",
  "creative testing",
  "funnels",
  "retention",
  "brand",
  "automation",
  "UGC",
];

export function Ticker() {
  return (
    <section className="relative border-y border-bone/10 bg-ink-2 py-6">
      <Marquee duration={38}>
        <div className="flex items-center whitespace-nowrap">
          {WORDS.map((w) => (
            <span key={w} className="flex items-center">
              <span className="px-8 font-display text-2xl font-semibold lowercase tracking-tight text-bone-2 md:text-3xl">
                {w}
              </span>
              <span className="h-2 w-2 shrink-0 bg-volt" />
            </span>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
