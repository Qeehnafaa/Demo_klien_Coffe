import { projects } from "@/lib/site-config";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-mute">
            Big projects, 2024–2026
          </p>
          <h2 className="font-display text-4xl text-bone md:text-5xl">
            A closer look.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-charcoal"
            >
              <div
                className="absolute inset-0 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                style={{
                  background:
                    i % 2 === 0
                      ? "linear-gradient(160deg, var(--coral), transparent 70%)"
                      : "linear-gradient(160deg, var(--indigo), transparent 70%)",
                }}
              />
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <span className="font-mono text-xs text-mute transition-colors group-hover:text-ink/70">
                  {p.year}
                </span>
                <div className="translate-y-3 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-mute transition-colors group-hover:text-ink/70">
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-bone transition-colors group-hover:text-ink">
                    {p.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
