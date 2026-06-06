"use client";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import AIJourney from "./components/AIJourney";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("mk-theme") as "dark" | "light" | null;
    if (saved) setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("mk-theme", next);
  };

  return (
    <div className={theme === "light" ? "light" : ""}>
      <Navbar theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Achievements />
        <AIJourney />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
