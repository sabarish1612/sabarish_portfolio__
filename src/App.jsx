import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useCardTilt, useScrollReveal, useScrollProgress } from './hooks/useEffects3D';

export default function App() {
  useCardTilt();
  useScrollReveal();
  const progressRef = useScrollProgress();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className="fixed inset-0 -z-20 pointer-events-none ambient-bg" aria-hidden="true" />
      <div className="fixed inset-0 -z-10 pointer-events-none grid-bg" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-ember-500 focus:text-white focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
