import { site } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="bg-ink py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 font-mono text-[12px] uppercase tracking-wider text-mute md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex gap-6">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="transition-colors hover:text-bone">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className="transition-colors hover:text-bone">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
