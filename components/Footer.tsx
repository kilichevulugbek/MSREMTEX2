
import React from 'react';

type View = 'home' | 'about' | 'vehicles' | 'services' | 'contact';

interface FooterProps {
  onNavigate: (view: View) => void;
  t: { tagline: string; nav: { home: string; about: string; garage: string; services: string; contact: string }; copy: string };
}

const Footer: React.FC<FooterProps> = ({ onNavigate, t }) => {
  const navItems: { name: string; view: View }[] = [
    { name: t.nav.home, view: 'home' },
    { name: t.nav.about, view: 'about' },
    { name: t.nav.garage, view: 'vehicles' },
    { name: t.nav.services, view: 'services' },
    { name: t.nav.contact, view: 'contact' },
  ];

  return (
    <footer className="bg-gray-950 text-white py-24 border-t border-gray-900">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-20">
          <div className="mb-12 lg:mb-0">
            <button onClick={() => onNavigate('home')} className="heading-font font-black text-4xl tracking-tighter group">
              MS REM<span className="text-blue-500 group-hover:text-blue-400 transition-colors"> TEX</span>
            </button>
            <p className="text-gray-500 mt-6 text-sm max-w-sm leading-relaxed font-medium">
              {t.tagline}
            </p>
          </div>
          
          <nav className="flex flex-wrap gap-x-12 gap-y-6">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => onNavigate(item.view)}
                className="text-gray-500 hover:text-blue-500 font-black uppercase text-sm tracking-[0.3em] transition-all"
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="pt-16 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-gray-700 text-[10px] uppercase tracking-[0.4em] font-black">
            &copy; {new Date().getFullYear()} {t.copy}
          </div>
          <div className="flex space-x-10 text-gray-700 text-[10px] uppercase tracking-[0.2em] font-black">
            <span className="hover:text-blue-500 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-blue-500 cursor-pointer transition-colors">EULA</span>
            <span className="hover:text-blue-500 cursor-pointer transition-colors">Protocol</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
