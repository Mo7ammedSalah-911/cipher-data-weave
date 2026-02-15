import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import DataFlowDivider from "@/components/DataFlowDivider";
import LiveMetrics from "@/components/LiveMetrics";
import { SectionConnector } from "@/components/ScrollEffects";

const ParticleField = lazy(() => import("@/components/ParticleField"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* 3D Particle background */}
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>

      {/* Live metrics sidebar */}
      <LiveMetrics />

      <div className="relative z-10">
        <Navigation />
        <main>
          <Hero />
          <DataFlowDivider label="extract" />
          <About />
          <SectionConnector />
          <DataFlowDivider label="transform" />
          <Experience />
          <SectionConnector />
          <DataFlowDivider label="process" />
          <Projects />
          <SectionConnector />
          <DataFlowDivider label="analyze" />
          <Skills />
          <SectionConnector />
          <DataFlowDivider label="deploy" />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
