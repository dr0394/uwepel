import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import Press from '../components/sections/Press';
import Services from '../components/sections/Services';
import TargetAudience from '../components/sections/TargetAudience';
import WhyUs from '../components/sections/WhyUs';
import CaseStudy from '../components/sections/CaseStudy';
import Testimonial from '../components/sections/Testimonial';
import About from '../components/sections/About';
import Process from '../components/sections/Process';
import Intro from '../components/sections/Intro';
import Contact from '../components/sections/Contact';
import { useContactForm } from '../lib/contactForm';
import { useSeo } from '../lib/seo';

export default function Home() {
  const openForm = useContactForm();
  const { hash } = useLocation();

  useSeo({
    title: 'KanzleiPel | Steuerstrafrecht & Insolvenzrecht | Bundesweite Vertretung',
    description:
      'Kompetente bundesweite Verteidigung gegen Ansprüche der Finanzverwaltung. Spezialist für Steuerstrafverfahren, Insolvenzrecht und internationale Fälle. Schnelle Ersteinschätzung.',
    keywords:
      'Steuerstrafrecht, Insolvenzrecht, Steuerfahndung, Rechtsanwalt, bundesweite Vertretung, internationale Fälle, Finanzverwaltung, Steuerstrafverfahren',
    path: '/',
  });

  // Arriving from another page via /#section
  useEffect(() => {
    if (!hash) return;
    const element = document.getElementById(hash.slice(1));
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <Hero onContactClick={openForm} />
      <About />
      <Press />
      <Services />

      <TargetAudience />
      <WhyUs />
      <CaseStudy />
      <Testimonial />
      <Process />
      <Intro />
      <Contact onContactFormClick={openForm} />
    </>
  );
}
