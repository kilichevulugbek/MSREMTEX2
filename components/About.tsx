
import React from 'react';
import { Milestone } from '../types';

interface AboutProps {
  t: { title: string; subtitle: string; story: Milestone[]; quote_title: string; quote_sub: string; btn: string };
  onStartBuild: () => void;
}

const About: React.FC<AboutProps> = ({ t, onStartBuild }) => {
  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="text-center mb-24">
        <h2 className="heading-font text-5xl font-black text-blue-900 mb-6 uppercase tracking-tight">{t.title}</h2>
        <div className="h-1.5 w-24 bg-blue-500 mx-auto"></div>
        <p className="mt-10 text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed font-light italic">
          "{t.subtitle}"
        </p>
      </div>

      <div className="relative">
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-blue-100 h-full top-0"></div>

        <div className="space-y-16 md:space-y-32">
          {t.story.map((milestone, index) => (
            <div key={milestone.year} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
              <div className="w-full md:w-[42%] mb-8 md:mb-0">
                <div className={`p-10 bg-white shadow-2xl rounded-none border-l-8 border-blue-600 transform transition-transform hover:scale-[1.02] duration-500`}>
                  <div className="text-blue-600 font-black text-4xl heading-font mb-4">{milestone.year}</div>
                  <h3 className="text-2xl font-black text-blue-900 mb-6 uppercase tracking-widest">{milestone.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-medium">
                    {milestone.description}
                  </p>
                </div>
              </div>
              <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-14 h-14 bg-blue-600 border-8 border-white rounded-full items-center justify-center z-10 shadow-2xl">
                <span className="text-white text-sm font-black">{index + 1}</span>
              </div>
              <div className="w-full md:w-[42%]"></div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-40 p-16 bg-blue-900 rounded-none text-white flex flex-col lg:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-10"></div>
        <div className="lg:w-2/3 mb-12 lg:mb-0 relative z-10">
          <h4 className="heading-font text-5xl font-black mb-8 uppercase tracking-tighter">{t.quote_title}</h4>
          <p className="text-blue-100 text-xl font-light leading-relaxed max-w-2xl">
            {t.quote_sub}
          </p>
        </div>
        <button onClick={onStartBuild} className="px-14 py-6 bg-blue-500 hover:bg-white hover:text-blue-900 text-white font-black uppercase tracking-[0.3em] transition-all rounded-none shadow-2xl relative z-10">
          {t.btn}
        </button>
      </div>
    </div>
  );
};

export default About;
