import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/Interactions";
import DataAtmosphere from "@/components/DataAtmosphere";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <DataAtmosphere />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />

      <Navigation />


      <main className="relative z-[2]">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Services />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
