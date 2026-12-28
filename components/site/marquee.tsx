import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
  variant?: "ink" | "bone" | "gold";
  separator?: string;
}

const variantClasses: Record<string, string> = {
  ink: "bg-[#0b0b0a] text-[#f3f0e8]",
  bone: "bg-[#141412] text-[#f3f0e8]",
  gold: "bg-[#b88a3e] text-[#0d0d0c]",
};

export function Marquee({
  items,
  reverse = false,
  className,
  variant = "ink",
  separator = "✦",
}: MarqueeProps) {
  const content = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex shrink-0 items-center gap-6 px-4 text-[clamp(1.35rem,2.4vw,2.4rem)] font-medium uppercase tracking-tight md:gap-10 md:px-6"
        >
          {item}
          <span
            aria-hidden="true"
            className={cn(
              "text-[0.75em]",
              variant === "ink" ? "text-[#c9a15a]" : variant === "gold" ? "text-[#0d0d0c]/55" : "text-[#f3f0e8]/35",
            )}
          >
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "marquee-group relative flex w-full overflow-hidden border-y border-current/10 py-5 md:py-7",
        variantClasses[variant],
        className,
      )}
    >
      <div
        className={cn(
          "marquee-track",
          reverse && "marquee-track-reverse",
        )}
      >
        {content}
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {items.map((item, index) => (
            <span
              key={`dup-${item}-${index}`}
              className="flex shrink-0 items-center gap-6 px-4 text-[clamp(1.35rem,2.4vw,2.4rem)] font-medium uppercase tracking-tight md:gap-10 md:px-6"
            >
              {item}
              <span
                aria-hidden="true"
                className={cn(
                  "text-[0.75em]",
                  variant === "ink" ? "text-[#c9a15a]" : variant === "gold" ? "text-[#0d0d0c]/55" : "text-[#f3f0e8]/35",
                )}
              >
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
