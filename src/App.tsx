import React from 'react';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { Navbar } from './components/layout/Navbar';
import { BackgroundEffects } from './components/layout/BackgroundEffects';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Stack } from './components/sections/Stack';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen text-[#0F172A] font-sans selection:bg-[#2563EB]/15 selection:text-[#1D4ED8] overflow-x-hidden">
        {/* Deep ambient tactile background (radial spotlight & subtle dot-grid) */}
        <BackgroundEffects />

        {/* Sticky glassmorphic floating top navbar */}
        <Navbar />

        {/* Core Portfolio Sections */}
        <main className="relative z-10 flex flex-col w-full">
          <Hero />
          <About />
          <Projects />
          <Stack />
          <Education />
          <Contact />
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
};

export default App;
