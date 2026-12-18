import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/sections/About.jsx';
import Projects from './components/sections/Projects.jsx';
import Skills from './components/sections/Skills.jsx';
import Experience from './components/sections/Experience.jsx';
import Certifications from './components/sections/Certifications.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/sections/Footer.jsx';
import AuroraBackground from './components/ui/AuroraBackground.jsx';
import CursorGlow from './components/ui/CursorGlow.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import ZipIntro from './components/intro/ZipIntro.jsx';
import './components/liveSites.js';
import './styles/live-sites.css';
import { observeDepthFrames } from './utils/observeDepthFrames.js';

function skipIntro() {
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') return false;
  if (window.location.hash) return true;
  try { return sessionStorage.getItem('portfolio-intro-seen') === 'yes'; }
  catch { return false; }
}

export default function App() {
  const [introDone, setIntroDone] = useState(skipIntro);
  useEffect(observeDepthFrames, []);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }, []);
  function finishIntro() {
    try { sessionStorage.setItem('portfolio-intro-seen', 'yes'); } catch {}
    setIntroDone(true);
  }
  return (
    <div className="page">
      {!introDone && <ZipIntro onDone={finishIntro} />}
      <ScrollProgress />
      <AuroraBackground />
      <CursorGlow />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header>
        <Nav />
      </header>
      <main id="main">
        <Hero />
        <section className="section site-showcase" id="websites" aria-labelledby="live-sites-title">
          <live-sites-showcase class="container"></live-sites-showcase>
        </section>
        <section className="section" id="prototypes" aria-labelledby="proto-title">
          <prototype-showcase class="container"></prototype-showcase>
        </section>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
