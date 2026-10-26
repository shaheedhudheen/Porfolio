import { Nav } from "@/components/portfolio/nav";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Projects } from "@/components/portfolio/projects";
import { Stack } from "@/components/portfolio/stack";
import { Experience } from "@/components/portfolio/experience";
import { Contact, Footer } from "@/components/portfolio/contact";

export default function Page() {
  return (
    <>
      <div className="grid-overlay" aria-hidden />
      <div className="grid-glow" aria-hidden />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Stack />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
