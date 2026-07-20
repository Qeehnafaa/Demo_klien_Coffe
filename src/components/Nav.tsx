import { site } from "@/lib/site-config";
import Link from "next/link";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
];

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-mono text-sm tracking-tight text-bone"
        >
          {site.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
          <span className="text-coral">.</span>
        </a>
        <ul className="hidden gap-8 font-mono text-[13px] uppercase tracking-wider text-mute md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-bone">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href="/admin"
          className="rounded-full border border-line px-4 py-2 font-mono text-[13px] uppercase tracking-wider text-bone transition-colors hover:border-coral hover:text-coral"
        >
          Admin
        </Link>
      </nav>
    </header>
  );
}
