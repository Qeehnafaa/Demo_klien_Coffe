type MarqueeProps = {
  items: string[];
  direction?: "left" | "right";
  variant?: "wordmark" | "pill";
};

export default function Marquee({
  items,
  direction = "left",
  variant = "wordmark",
}: MarqueeProps) {
  const doubled = [...items, ...items];
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="marquee-track overflow-hidden border-y border-line/60 bg-charcoal py-6">
      <div className={`flex w-max gap-10 ${animClass}`}>
        {doubled.map((item, i) =>
          variant === "wordmark" ? (
            <span
              key={i}
              className="font-mono text-lg tracking-wide text-mute/70 md:text-xl"
            >
              {item}
            </span>
          ) : (
            <span
              key={i}
              className="whitespace-nowrap rounded-full border border-line px-5 py-2 font-mono text-[13px] uppercase tracking-wider text-bone/80"
            >
              {item}
            </span>
          )
        )}
      </div>
    </div>
  );
}
