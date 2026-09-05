import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

/*
 * Gives each `.stack-section` the sticky `top` offset that makes it pin only
 * when its bottom edge reaches the bottom of the screen. Sections at or under
 * one viewport tall get 0; a taller one gets a negative offset equal to its
 * overflow, so it scrolls through completely before it pins. Heights change
 * with the viewport and with content (Projects expands via "View More"), so
 * they are re-measured rather than computed once.
 */
function useStackedSections() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = Array.from(document.querySelectorAll('.stack-section'));

    const sync = () => {
      sections.forEach((section) => {
        section.style.top = reducedMotion.matches
          ? ''
          : `${Math.min(0, window.innerHeight - section.offsetHeight)}px`;
      });
    };

    sync();

    const observer = new ResizeObserver(sync);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener('resize', sync);
    reducedMotion.addEventListener('change', sync);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);
}

export default function App() {
  useStackedSections();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
