import { site } from "@/lib/site-config";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="orb-1 absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-coral/25 blur-[110px]" />
        <div className="orb-2 absolute right-1/4 top-1/2 h-[380px] w-[380px] rounded-full bg-indigo/25 blur-[110px]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <p className="mb-6 font-mono text-[13px] uppercase tracking-[0.2em] text-mute">
          {site.role}
        </p>
        <h1 className="max-w-4xl font-display text-[13vw] leading-[0.95] tracking-tight text-bone md:text-[6.4rem]">
          Design it.
          <br />
          <span className="text-gradient italic">Build it.</span> Ship it.
        </h1>
        <p className="mt-8 max-w-md text-[15px] leading-relaxed text-mute">
          {site.tagline}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-full bg-bone px-6 py-3 font-mono text-[13px] uppercase tracking-wider text-ink transition-transform hover:scale-[1.03]"
          >
            See the work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line px-6 py-3 font-mono text-[13px] uppercase tracking-wider text-bone transition-colors hover:border-indigo hover:text-indigo"
          >
            {site.email}
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-mute md:flex">
        <span>Scroll</span>
        <span className="h-8 w-px rule-gradient" />
      </div>
    </section>
  );
}
