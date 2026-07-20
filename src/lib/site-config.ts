// Edit file ini untuk mengganti semua konten personal di seluruh situs.
export const site = {
  name: "Jordan Cole",
  role: "Full-stack Designer & Developer",
  email: "hello@jordancole.dev",
  location: "Based in Jakarta, working worldwide",
  tagline:
    "I design the interface and ship the code behind it — no handoff, no drift between the mock and the merge.",
  socials: [
    { label: "Dribbble", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
  ],
};

export const clients = [
  "NORTHWIND",
  "VELA STUDIO",
  "ORBIT LABS",
  "ATLAS & CO",
  "KESTREL",
  "MONOTYPE",
  "HARBOR",
  "FERN DIGITAL",
];

export const work = [
  {
    title: "Aurora Banking App",
    tag: "Product design",
    kind: "design" as const,
    year: "2026",
  },
  {
    title: "Ledger CLI",
    tag: "Developer tool",
    kind: "dev" as const,
    year: "2025",
  },
  {
    title: "Pulse Fitness",
    tag: "Mobile app",
    kind: "design" as const,
    year: "2025",
  },
  {
    title: "Nimbus Dashboard",
    tag: "Web application",
    kind: "dev" as const,
    year: "2025",
  },
  {
    title: "Kioo Commerce",
    tag: "Full-stack build",
    kind: "dev" as const,
    year: "2024",
  },
  {
    title: "Sable Editorial",
    tag: "Brand + web",
    kind: "design" as const,
    year: "2024",
  },
];

export const stats = [
  { value: "48", label: "Projects shipped" },
  { value: "12", label: "Countries served" },
  { value: "6", label: "Years in practice" },
  { value: "98%", label: "Client satisfaction" },
];

export const skills = [
  "UI/UX design",
  "Frontend engineering",
  "Design systems",
  "Backend APIs",
  "Motion design",
  "Product strategy",
  "Accessibility",
  "Brand identity",
];

export const services = [
  {
    title: "UI/UX design",
    description:
      "Wireframes through polished interfaces, grounded in real user flows rather than decoration.",
    icon: "PenTool",
  },
  {
    title: "Web development",
    description:
      "Production front-ends and APIs built on the same design system, so nothing gets lost in translation.",
    icon: "Code2",
  },
  {
    title: "Design systems",
    description:
      "Component libraries and tokens that keep a product coherent as more people build on it.",
    icon: "Layers",
  },
  {
    title: "Motion & graphics",
    description:
      "Purposeful micro-interactions and motion that clarify state instead of decorating it.",
    icon: "Sparkles",
  },
];

export const projects = [
  { title: "Aurora Banking", category: "Product design", year: "2026" },
  { title: "Ledger CLI", category: "Developer tool", year: "2025" },
  { title: "Pulse Fitness", category: "Mobile app", year: "2025" },
  { title: "Nimbus Dashboard", category: "Web app", year: "2025" },
  { title: "Kioo Commerce", category: "Full-stack", year: "2024" },
  { title: "Sable Editorial", category: "Brand + web", year: "2024" },
];
