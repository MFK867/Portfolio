import React, { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResearchSection } from './components/ResearchSection';
import { ServicesSection } from './components/ServicesSection';
import { StackMarquee } from './components/StackMarquee';
import { WorkSection } from './components/WorkSection';
import { ProjectItem } from './data/portfolioData';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary">
      {/* Subtle matte texture overlay */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-40 opacity-50" />

      <Navbar />

      <main>
        <Hero />
        <StackMarquee />
        <WorkSection onSelectProject={setSelectedProject} />
        <ResearchSection />
        <ServicesSection />
        <ExperienceSection />
        <FaqSection />
      </main>

      <ContactFooter />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default App;
