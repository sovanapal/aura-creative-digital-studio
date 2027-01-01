import { useState } from 'react';
import { EDITABLE_PROJECTS, ProjectItem } from './data/studioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

/**
 * Root page for AURA — Personal portfolio of Sovana Pal.
 * Edit text, interests, links, and projects directly in src/data/studioData.ts.
 */
export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeList, setActiveList] = useState<ProjectItem[]>(EDITABLE_PROJECTS);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [prefilledNote, setPrefilledNote] = useState<string>('');

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProject = (project: ProjectItem, list: ProjectItem[]) => {
    setActiveList(list);
    setSelectedProject(project);
  };

  const handleInquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setPrefilledNote('');
    scrollToContact();
  };

  const handleProjectNavigate = (direction: -1 | 1) => {
    if (!selectedProject || activeList.length === 0) return;
    const currentIndex = activeList.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + activeList.length) % activeList.length;
    setSelectedProject(activeList[nextIndex]);
  };

  const handleInquireFromProject = (projectTitle: string) => {
    setSelectedProject(null);
    setPreselectedService('General Inquiry');
    setPrefilledNote(
      `I explored ${projectTitle} on your portfolio and would love to ask a question or collaborate.`
    );
    window.setTimeout(() => {
      scrollToContact();
    }, 100);
  };

  const selectedIndex = selectedProject
    ? activeList.findIndex((p) => p.id === selectedProject.id)
    : -1;

  return (
    <div className="min-h-screen bg-[#F7F5E8] text-[#373B2C]">
      <Navbar onNavigateContact={scrollToContact} />

      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <ServicesSection onInquireService={handleInquireService} />
        <ProcessSection />
        <ContactSection
          preselectedService={preselectedService}
          prefilledNote={prefilledNote}
        />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        projectNumber={selectedIndex >= 0 ? selectedIndex + 1 : undefined}
        totalProjects={activeList.length}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleProjectNavigate(-1)}
        onNext={() => handleProjectNavigate(1)}
        onInquire={handleInquireFromProject}
      />
    </div>
  );
}
