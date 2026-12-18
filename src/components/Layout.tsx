import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';
import MultiStepForm from './MultiStepForm';
import WhatsAppButton from './WhatsAppButton';
import CookieBanner from './CookieBanner';
import { ContactFormContext } from '../lib/contactForm';

export default function Layout() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  const openForm = () => setIsFormOpen(true);

  return (
    <ContactFormContext.Provider value={openForm}>
      <div className="min-h-screen overflow-x-hidden flex flex-col">
        <Navigation onContactClick={openForm} />

        <main className="flex-1">
          <Outlet />
        </main>

        <Footer />

        <MultiStepForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        <WhatsAppButton />
        <CookieBanner />
      </div>
    </ContactFormContext.Provider>
  );
}
