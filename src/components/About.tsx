import { site, stats } from "@/lib/site-config";

export default function About() {
  return (
    <section id="about" className="border-y border-line/60 bg-charcoal-soft py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-10">
        <div>
          <p className="mb-3 font-mono text-[13px] uppercase tracking-[0.2em] text-mute">
            About
          </p>
          <h2 className="mb-6 max-w-md font-display text-4xl text-bone md:text-5xl">
            Trained as a designer, employed as both.
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-mute">
            {site.tagline} That means fewer meetings spent explaining
            intent, and a lot more shipped on the first pass.{" "}
            {site.location}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-line pl-5">
              <p className="font-display text-5xl text-bone">{s.value}</p>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-mute">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
