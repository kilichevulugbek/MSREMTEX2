
import React from 'react';

interface HeroProps {
  t: { est: string; title: string; subtitle: string; gallery: string; quote: string };
  onShowVehicles: () => void;
  onGetQuote: () => void;
}

const Hero: React.FC<HeroProps> = ({ t, onShowVehicles, onGetQuote }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://player.vimeo.com/external/494132049.sd.mp4?s=d0092c48f219d3f10123ef61a5b8109d93616235&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-blue-900/40 bg-gradient-to-r from-blue-900/90 via-blue-900/30 to-transparent"></div>
      </div>

      <div className="relative z-10 h-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center">
        <div className="w-full md:w-2/3 lg:w-1/2">
          <div className="animate-in slide-in-from-left duration-1000">
            <span className="inline-block py-1.5 px-4 mb-6 rounded-none bg-blue-500 text-white text-[10px] font-black uppercase tracking-[0.3em]">
              {t.est}
            </span>
            <h1 className="heading-font text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8">
              {t.title}
            </h1>
            <p className="text-xl md:text-2xl text-blue-50 mb-12 leading-relaxed font-light max-w-lg">
              {t.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={onShowVehicles}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-none font-black uppercase tracking-[0.2em] transition-all text-center shadow-2xl"
              >
                {t.gallery}
              </button>
              <button
                onClick={onGetQuote}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white border border-white/30 px-10 py-5 rounded-none font-black uppercase tracking-[0.2em] transition-all text-center"
              >
                {t.quote}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
