import { scrollToId } from "./Nav";

const COLS = [
  {
    head: "Navigate",
    links: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Approach", href: "#approach" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    head: "Social",
    links: [
      { label: "Instagram", href: "#" },
      { label: "TikTok", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "YouTube", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 px-[5vw] pt-24">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img
              src="/brand/lockup-dark.png"
              alt="ReachWell Media"
              className="h-11 w-auto"
            />
            <p className="mt-6 max-w-xs text-bone-2">
              A scaling agency for brands done being the internet's best-kept
              secret.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.head}>
              <div className="mb-5 font-mono text-[12px] uppercase tracking-[0.2em] text-mute">
                {c.head}
              </div>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => l.href.startsWith("#") && scrollToId(l.href)}
                      className="group flex items-center gap-2 text-bone-2 transition-colors hover:text-bone"
                    >
                      <span className="h-1.5 w-1.5 bg-volt opacity-0 transition-opacity group-hover:opacity-100" />
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-bone/10 py-8 font-mono text-[12px] uppercase tracking-[0.14em] text-mute md:flex-row md:items-center md:justify-between">
          <span>© 2025 ReachWell Media</span>
          <span className="flex items-center gap-2">
            Growth, engineered <span className="h-1.5 w-1.5 bg-volt" />
          </span>
        </div>
      </div>

      {/* full-bleed wordmark */}
      <div
        aria-hidden
        className="pointer-events-none select-none text-center font-display text-[24vw] font-black leading-[0.7] tracking-[-0.03em] text-outline opacity-[0.13]"
      >
        reachwell
      </div>
    </footer>
  );
}
