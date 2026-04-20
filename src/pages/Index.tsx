import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Education from "@/components/portfolio/Education";
import Contact from "@/components/portfolio/Contact";
import BackToTop from "@/components/portfolio/BackToTop";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Snigdha Keshri — Full Stack Developer";
    const desc =
      "Portfolio of Snigdha Keshri — Full Stack Developer & CS undergraduate building scalable, user-focused web applications with React and Node.js.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <BackToTop />
    </main>
  );
};

export default Index;
