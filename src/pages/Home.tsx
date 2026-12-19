import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Skills } from '../components/Skills';
import { Services } from '../components/Services';
import { Process } from '../components/Process';
import { Education } from '../components/Education';
import { Communication } from '../components/Communication';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

const SECTION_IDS = [
  'about',
  'experience',
  'projects',
  'skills',
  'services',
  'process',
  'contact',
];

export function Home() {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0 && visible[0].target.id) {
        setActiveSection(visible[0].target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-28% 0px -55% 0px',
      threshold: [0.1, 0.25, 0.5],
    });

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    observers.push(observer);

    const onScrollTop = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900">
      <BackgroundEffects />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Services />
        <Process />
        <Education />
        <Communication />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

