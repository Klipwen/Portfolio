import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import MobileNav from './components/layout/MobileNav';
import ScrollBackground from './components/layout/ScrollBackground';
import Footer from './components/layout/Footer';
import BackToTop from './components/layout/BackToTop';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import ToolsProcess from './components/sections/ToolsProcess';
import Projects from './components/sections/Projects';
import Credentials from './components/sections/Credentials';
import Contact from './components/sections/Contact';
import ResumeModal from './components/modals/ResumeModal';
import useMouseLight from './hooks/useMouseLight';
import useActiveSection from './hooks/useActiveSection';
import useSmoothScroll from './hooks/useSmoothScroll';
import { navLinks } from './data/siteData';

const SECTION_IDS = navLinks.map((link) => link.id);

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useActiveSection(SECTION_IDS);

  // Smooth inertia scrolling across sections
  useSmoothScroll();
  // Dynamic light source tracking following cursor position in real-time
  useMouseLight();

  return (
    <>
      <ScrollBackground />
      <Navbar activeId={activeSection} onSelect={setActiveSection} />

      <main>
        <Hero onPreviewResume={() => setResumeOpen(true)} />
        <About />
        <ToolsProcess />
        <Projects />
        <Credentials />
        <Contact />
      </main>

      <Footer />
      <MobileNav activeId={activeSection} onSelect={setActiveSection} />
      <BackToTop />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
