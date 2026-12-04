import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { AboutContact } from './components/AboutContact';
import { Footer } from './components/Footer';
import type { ProjectTypeOption } from './data/joineryData';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectTypeOption>('Bespoke Furniture');

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, []);

  const handleEnquireWithProjectType = useCallback(
    (projectType: ProjectTypeOption) => {
      setSelectedProjectType(projectType);
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F7] text-[#292529]">
      <Header onDiscussClick={() => scrollToSection('#contact')} />

      <main className="flex-1">
        <Hero
          onDiscussClick={() => scrollToSection('#contact')}
          onExploreClick={() => scrollToSection('#work')}
        />
        <Services onSelectService={handleEnquireWithProjectType} />
        <Gallery onEnquireWork={handleEnquireWithProjectType} />
        <AboutContact
          selectedProjectType={selectedProjectType}
          onProjectTypeChange={setSelectedProjectType}
        />
      </main>

      <Footer />
    </div>
  );
}
