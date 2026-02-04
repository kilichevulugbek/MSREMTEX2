
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import News from './components/News';
import About from './components/About';
import Vehicles from './components/Vehicles';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { TRANSLATIONS, GET_VEHICLES } from './constants';
import { Language } from './types';

type View = 'home' | 'about' | 'vehicles' | 'services' | 'contact';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [lang, setLang] = useState<Language>('en');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (newView: View) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = TRANSLATIONS[lang];
  const vehiclesData = GET_VEHICLES(lang);

  const renderContent = () => {
    switch (view) {
      case 'home':
        return (
          <>
            <Hero 
              t={t.hero} 
              onShowVehicles={() => handleNavigate('vehicles')} 
              onGetQuote={() => handleNavigate('contact')} 
            />
            <News t={t.news} />
            <section className="py-20 bg-white">
              <Vehicles 
                t={t.vehicles} 
                data={vehiclesData} 
                previewOnly 
                onShowMore={() => handleNavigate('vehicles')} 
              />
            </section>
          </>
        );
      case 'about':
        return (
          <section className="py-32 bg-gray-50 min-h-screen">
            <About t={t.about} onStartBuild={() => handleNavigate('contact')} />
          </section>
        );
      case 'vehicles':
        return (
          <section className="py-32 bg-white min-h-screen">
            <Vehicles t={t.vehicles} data={vehiclesData} />
          </section>
        );
      case 'services':
        return (
          <section className="py-32 bg-blue-900 text-white min-h-screen">
            <Services t={t.services} />
          </section>
        );
      case 'contact':
        return (
          <section className="py-32 bg-gray-50 min-h-screen">
            <Contact t={t.contact} />
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-blue-200 selection:text-blue-900 flex flex-col">
      <Navbar 
        isScrolled={isScrolled} 
        currentView={view} 
        currentLang={lang}
        onNavigate={handleNavigate} 
        onLangChange={setLang}
        t={t.nav}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer t={t.footer} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
