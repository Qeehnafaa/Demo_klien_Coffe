import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import About from "@/components/About";
import Statement from "@/components/Statement";
import ProjectsGrid from "@/components/ProjectsGrid";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import { clients, skills } from "@/lib/site-config";

export default function Home() {
  return (
    <div className="bg-ink text-bone min-h-screen">
    <main className="relative">
      <Nav />
      <Hero />
      <Marquee items={clients} direction="left" variant="wordmark" />
      <Work />
      <About />
      <Statement />
      <ProjectsGrid />
      <Marquee items={skills} direction="right" variant="pill" />
      <Services />
      <Footer />
    </main>
    </div>
  );
}
