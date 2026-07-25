import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Marquee({
  children,
  duration = 34,
  reverse = false,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative flex w-full overflow-hidden", className)}>
      <div
        className={cn(
          "marquee-track flex shrink-0 items-center",
          reverse && "marquee-reverse",
        )}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {children}
        <span aria-hidden className="contents">
          {children}
        </span>
      </div>
    </div>
  );
}
