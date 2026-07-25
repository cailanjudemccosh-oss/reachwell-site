import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getLenis } from "@/lib/useLenis";
import { Magnetic } from "@/components/Magnetic";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
];

export function scrollToId(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -10 });
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [inverted, setInverted] = useState(false); // over a light (lime) section
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const band = 34;
      let inv = false;
      document.querySelectorAll("[data-nav-light]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= band && r.bottom >= band) inv = true;
      });
      setInverted(inv);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          inverted
            ? "border-b border-transparent bg-transparent"
            : scrolled
              ? "border-b border-bone/10 bg-ink/70 backdrop-blur-xl"
              : "border-b border-transparent",
        )}
      >
        <nav className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-[5vw]">
          <button
            onClick={() => go("#top")}
            className="flex items-center gap-2"
            aria-label="ReachWell — home"
          >
            <img src="/brand/avatar.png" alt="" className="h-8 w-8 rounded-md" />
            <span
              className={cn(
                "font-display text-lg font-black tracking-tight transition-colors",
                inverted ? "text-ink" : "text-bone",
              )}
            >
              reachwell
            </span>
          </button>

          <div className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={cn(
                  "group relative font-mono text-[12px] uppercase tracking-[0.18em] transition-colors",
                  inverted
                    ? "text-ink/70 hover:text-ink"
                    : "text-bone-2 hover:text-bone",
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full",
                    inverted ? "bg-ink" : "bg-volt",
                  )}
                />
              </button>
            ))}
            <Magnetic strength={0.5}>
              <button
                onClick={() => go("#contact")}
                data-cursor
                className={cn(
                  "group flex items-center gap-2 px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-colors",
                  inverted
                    ? "bg-ink text-bone hover:bg-ink-2"
                    : "bg-volt text-ink hover:bg-bone",
                )}
              >
                Start scaling
                <span
                  className={cn(
                    "inline-block h-1.5 w-1.5 transition-transform duration-300 group-hover:translate-x-1",
                    inverted ? "bg-volt" : "bg-ink",
                  )}
                />
              </button>
            </Magnetic>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Menu"
            aria-expanded={open}
          >
            <span
              className={cn(
                "h-px w-6 transition-all",
                inverted ? "bg-ink" : "bg-bone",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-6 transition-all",
                inverted ? "bg-ink" : "bg-bone",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink px-[8vw] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...LINKS, { label: "Start scaling", href: "#contact" }].map((l, i) => (
              <motion.button
                key={l.href}
                onClick={() => go(l.href)}
                className="py-2 text-left font-display text-5xl font-black lowercase text-bone"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i }}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
