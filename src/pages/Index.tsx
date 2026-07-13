import { lazy, Suspense } from "react";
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
import DataFlowDivider from "@/components/DataFlowDivider";
import LiveMetrics from "@/components/LiveMetrics";

const ParticleField = lazy(() => import("@/components/ParticleField"));
const PremiumOverlay = lazy(() => import("@/components/PremiumOverlay"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* 3D Particle background */}
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>

      <Suspense fallback={null}>
        <PremiumOverlay />
      </Suspense>

      {/* Live metrics sidebar */}
      <LiveMetrics />

      <div className="relative z-10">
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
          <DataFlowDivider label="optimize" />
          <Services />
          <DataFlowDivider label="certify" />
          <Certifications />
          <DataFlowDivider label="deploy" />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
