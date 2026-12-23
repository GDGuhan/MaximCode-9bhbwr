import Hero from "@/components/features/Hero";
import About from "@/components/features/About";
import Services from "@/components/features/Services";
import Internships from "@/components/features/Internships";
import Skills from "@/components/features/Skills";
import Projects from "@/components/features/Projects";
import Testimonials from "@/components/features/Testimonials";
import FAQ from "@/components/features/FAQ";
import Contact from "@/components/features/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="glow-divider" />
      <About />
      <div className="glow-divider" />
      <Services />
      <div className="glow-divider" />
      <Internships />
      <div className="glow-divider" />
      <Skills />
      <div className="glow-divider" />
      <Projects />
      <div className="glow-divider" />
      <Testimonials />
      <div className="glow-divider" />
      <FAQ />
      <div className="glow-divider" />
      <Contact />
    </main>
  );
}
