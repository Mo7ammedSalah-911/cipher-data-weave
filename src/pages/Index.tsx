import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import DataFlowDivider from "@/components/DataFlowDivider";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <DataFlowDivider label="extract" />
        <About />
        <DataFlowDivider label="transform" />
        <Experience />
        <DataFlowDivider label="process" />
        <Projects />
        <DataFlowDivider label="analyze" />
        <Skills />
        <DataFlowDivider label="deploy" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
