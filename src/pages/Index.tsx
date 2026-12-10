import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import TableauProjects from "@/components/TableauProjects";
import Frameworks from "@/components/Frameworks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const section = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (section) {
      window.requestAnimationFrame(() => section.scrollIntoView({ behavior: "smooth" }));
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <TableauProjects />
      <Frameworks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
