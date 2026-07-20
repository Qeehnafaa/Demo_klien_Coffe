import { work } from "@/lib/site-config";

export default function Work() {
  return (
    <section id="work" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-mute">
              Selected work
            </p>
            <h2 className="font-display text-4xl text-bone md:text-5xl">
              Two crafts, one build.
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-mute md:block">
            Coral marks the design-led projects, indigo marks the
            engineering-led ones. Most are both.
          </p>
        </div>
      </div>

      <div className="scrollbar-none flex gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:px-[max(1.5rem,calc((100vw-72rem)/2))]">
        {work.map((item) => (
          <article
            key={item.title}
            className="group relative h-80 w-72 shrink-0 overflow-hidden rounded-2xl border border-line bg-charcoal md:h-96 md:w-80"
          >
            <div
              className={`absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-40 ${
                item.kind === "design"
                  ? "bg-gradient-to-br from-coral to-transparent"
                  : "bg-gradient-to-br from-indigo to-transparent"
              }`}
            />
            <div className="relative flex h-full flex-col justify-end p-6">
              <span
                className={`mb-3 w-fit rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                  item.kind === "design"
                    ? "border-coral-dim text-coral"
                    : "border-indigo-dim text-indigo"
                }`}
              >
                {item.tag}
              </span>
              <h3 className="font-display text-2xl text-bone">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-mute">{item.year}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
