import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Journey } from '../sections/Journey';
import { Projects } from '../sections/Projects';
import { HowIThink } from '../sections/HowIThink';
import { Principles } from '../sections/Principles';
import { Goals } from '../sections/Goals';
import { Contact } from '../sections/Contact';

export function HomePage({ onResumeClick }) {
  const location = useLocation();

  useEffect(() => {
    document.title = 'LAKSH — Laxmikanta Singh | Aspiring Full-Stack Developer';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  }, [location.hash]);

  return (
    <main id="main-content">
      <Hero onResumeClick={onResumeClick} />
      <About />
      <Journey />
      <Projects />
      <HowIThink />
      <Principles />
      <Goals />
      <Contact onResumeClick={onResumeClick} />
    </main>
  );
}
