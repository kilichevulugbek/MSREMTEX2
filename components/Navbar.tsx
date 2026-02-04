
import React, { useState } from 'react';
import { Language } from '../types';

type View = 'home' | 'about' | 'vehicles' | 'services' | 'contact';

interface NavbarProps {
  isScrolled: boolean;
  currentView: View;
  currentLang: Language;
  onNavigate: (view: View) => void;
  onLangChange: (lang: Language) => void;
  t: { home: string; about: string; vehicles: string; services: string; contact: string };
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, currentView, currentLang, onNavigate, onLangChange, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navLinks: { name: string; view: View }[] = [
    { name: t.home, view: 'home' },
    { name: t.about, view: 'about' },
    { name: t.vehicles, view: 'vehicles' },
    { name: t.services, view: 'services' },
    { name: t.contact, view: 'contact' },
  ];

  const handleLinkClick = (view: View) => {
    onNavigate(view);
    setIsOpen(false);
  };

  const navThemeClass = isScrolled || currentView !== 'home' 
    ? 'bg-white shadow-lg py-4' 
    : 'bg-transparent py-6';
  
  const textThemeClass = isScrolled || currentView !== 'home'
    ? 'text-gray-900'
    : 'text-white';

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'uz', label: 'UZ' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navThemeClass}`}>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <button 
              onClick={() => handleLinkClick('home')} 
              className={`heading-font font-black text-2xl tracking-tighter ${textThemeClass}`}
            >
              MS REM<span className="text-blue-500"> TEX</span>
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <div className="flex items-baseline space-x-10">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.view)}
                  className={`px-3 py-2 text-sm font-bold uppercase tracking-widest transition-colors ${
                    currentView === link.view ? 'text-blue-600' : `${textThemeClass} opacity-70 hover:opacity-100 hover:text-blue-500`
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`flex items-center space-x-2 px-4 py-2 border-2 ${isScrolled || currentView !== 'home' ? 'border-gray-100 text-gray-900' : 'border-white/20 text-white'} font-black text-xs transition-all hover:bg-blue-600 hover:text-white hover:border-blue-600`}
              >
                <span>{currentLang.toUpperCase()}</span>
                <svg className={`w-3 h-3 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { onLangChange(l.code); setLangMenuOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-xs font-black uppercase tracking-widest hover:bg-blue-50 transition-colors ${currentLang === l.code ? 'text-blue-600' : 'text-gray-900'}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
             {/* Mobile Language Switch */}
             <div className="flex space-x-2">
                {languages.map(l => (
                  <button 
                    key={l.code} 
                    onClick={() => onLangChange(l.code)}
                    className={`text-[10px] font-black w-8 h-8 flex items-center justify-center border ${currentLang === l.code ? 'bg-blue-600 border-blue-600 text-white' : `${textThemeClass} border-current opacity-40`}`}
                  >
                    {l.code.toUpperCase()}
                  </button>
                ))}
             </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${textThemeClass}`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full left-0 animate-in fade-in slide-in-from-top-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.view)}
                className={`block w-full text-left px-3 py-4 text-base font-bold ${
                  currentView === link.view ? 'text-blue-600 bg-blue-50' : 'text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
