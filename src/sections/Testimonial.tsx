import { MaskLine, FadeUp } from "@/components/Reveal";

export function Testimonial() {
  return (
    <section className="border-t border-bone/10 bg-ink-2 px-[5vw] py-28 md:py-40">
      <div className="mx-auto max-w-[1300px]">
        <span className="mb-8 block h-4 w-4 bg-volt" />
        <blockquote className="font-display text-[clamp(1.7rem,4.6vw,3.7rem)] font-black lowercase leading-[1.06] tracking-[-0.02em] text-bone">
          <MaskLine>reachwell didn’t just run our ads —</MaskLine>
          <MaskLine>
            they rebuilt how we think about{" "}
            <span className="text-volt">growth.</span>
          </MaskLine>
          <MaskLine>we 3×’d revenue in a quarter</MaskLine>
          <MaskLine>and haven’t looked back.</MaskLine>
        </blockquote>

        <FadeUp className="mt-12 flex items-center gap-4">
          <img
            src="https://picsum.photos/seed/rw-founder/120/120"
            alt=""
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="h-12 w-12 rounded-full grayscale"
          />
          <div>
            <div className="font-mono text-sm text-bone">Maya Ellison</div>
            <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
              Founder, Northwind
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
