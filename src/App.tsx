import { useEffect, useState } from 'react';
import { navItems } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Documents } from './components/Documents';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollBottom = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', onScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBottom);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#18181B]">
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <Projects />
        <Timeline />
        <Documents />
      </main>

      <Footer />
    </div>
  );
}

export default App;
