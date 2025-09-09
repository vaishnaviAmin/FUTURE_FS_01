// src/pages/Home.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="scroll-smooth">
        <Hero id="home" />
        <About id="about" />
        <Projects id="projects" />
        <Contact id="contact" />
      </main>
      <Footer />
    </>
  );
}
