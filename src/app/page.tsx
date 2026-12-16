import {
  CursorGlow,
  Nav,
  Hero,
  About,
  Projects,
  Stack,
  Experience,
  Education,
  Contact,
} from "@/components/portfolio";

export default function Page() {
  return (
    <>
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
