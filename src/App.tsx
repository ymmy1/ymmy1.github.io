import { useState, useEffect, useRef } from 'react';
import type { Theme } from './types';

import './styles/scss/global.scss';

import bgLarge from './assets/AVIF/bg.avif';
import bgMedium from './assets/AVIF/bgMedium.avif';
import bgSmall from './assets/AVIF/bgSmall.avif';

import Sakura from './components/Sakura';
import AboutSection from './components/AboutSection';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function pickJapanBg(): string {
  const ratio = window.innerWidth / window.innerHeight;
  return ratio >= 1.5 ? bgLarge : ratio >= 1 ? bgMedium : bgSmall;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('japan');
  const [japanBg, setJapanBg] = useState(pickJapanBg);
  const [fading, setFading] = useState(false);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const switchTheme = () => {
    if (fading) return;
    setFading(true);
    fadeTimer.current = setTimeout(() => {
      setTheme((t) => (t === 'japan' ? 'minimal' : 'japan'));
      fadeTimer.current = setTimeout(() => setFading(false), 50);
    }, 260);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onResize = () => setJapanBg(pickJapanBg());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div id='main_container'>
      <div className={`theme-fade${fading ? ' active' : ''}`} aria-hidden />
      <Sakura
        bg={theme === 'japan' ? japanBg : null}
        theme={theme}
        switchTheme={switchTheme}
      />
      <div className='content-wrapper'>
        <main>
          <AboutSection />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
