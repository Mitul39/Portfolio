"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import FeaturedProject from "@/components/FeaturedProject";
import Projects from "@/components/Projects";
import CurrentlyBuilding from "@/components/CurrentlyBuilding";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

const ParticleBackground = dynamic(
  () => import("@/components/ParticleBackground"),
  { ssr: false }
);
const GitHubActivity = dynamic(() => import("@/components/GitHubActivity"), {
  ssr: false,
});
const AIChatbot = dynamic(() => import("@/components/AIChatbot"), {
  ssr: false,
});

export default function Home() {
  return (
    <ThemeProvider>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        <CurrentlyBuilding />
        <Experience />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
      <AIChatbot />
    </ThemeProvider>
  );
}
