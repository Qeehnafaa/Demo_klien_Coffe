import { PenTool, Code2, Layers, Sparkles, ArrowUpRight } from "lucide-react";
import { services, site } from "@/lib/site-config";

const icons = { PenTool, Code2, Layers, Sparkles };

export default function Services() {
  return (
    <section
      id="services"
      className="border-y border-line/60 bg-charcoal-soft py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-16">
        <div>
          <div className="mb-10 flex items-center gap-3">
            <span className="h-6 w-1.5 rounded-full rule-gradient" />
            <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-mute">
              Our services
            </p>
          </div>

          <ul className="divide-y divide-line">
            {services.map((s) => {
              const Icon = icons[s.icon as keyof typeof icons];
              return (
                <li key={s.title} className="group py-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-bone transition-colors group-hover:border-coral group-hover:text-coral">
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-bone">
                        {s.title}
                      </h3>
                      <p className="mt-1 max-w-sm text-sm leading-relaxed text-mute">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div id="contact" className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-charcoal">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo/20 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-coral/20 blur-[80px]" />
            <div className="relative flex aspect-[4/5] flex-col justify-between p-8">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-wider text-mute">
                  Currently available
                </p>
                <h3 className="mt-3 font-display text-3xl text-bone">
                  Got a product to design or build?
                </h3>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-lg text-bone">
                    {site.name}
                  </p>
                  <p className="font-mono text-xs text-mute">{site.role}</p>
                </div>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 rounded-full bg-coral px-5 py-3 font-mono text-[13px] uppercase tracking-wider text-ink transition-transform hover:scale-105"
                >
                  Say hi
                  <ArrowUpRight size={15} strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
