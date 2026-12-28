import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Gallery from "./components/Gallery";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = ["home", "about", "projects", "services", "experience", "skills", "gallery", "education", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -5% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
    // Fallback: ensure nothing stays invisible if observer misses
    setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    }, 1200);

    return () => { obs.disconnect(); revealObs.disconnect(); };
  }, []);
  return (
    <div className="min-h-screen bg-deep">
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Experience />
        <Skills />
        <Gallery />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
