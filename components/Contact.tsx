
import React from 'react';

interface ContactProps {
  t: { title: string; subtitle: string; workshop: string; voice: string; hours: string; messenger: string; support: string; headquarters: string; appointment: string };
}

const Contact: React.FC<ContactProps> = ({ t }) => {
  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="text-center mb-24">
        <h2 className="heading-font text-5xl font-black text-blue-900 mb-6 uppercase tracking-tight">{t.title}</h2>
        <div className="h-1.5 w-24 bg-blue-500 mx-auto"></div>
        <p className="mt-10 text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed font-light">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="bg-white p-16 shadow-2xl flex flex-col items-center justify-center border-b-[12px] border-blue-600 transform transition-all hover:-translate-y-2 duration-500">
          <div className="w-40 h-40 bg-blue-50 rounded-none flex items-center justify-center mb-10">
            <svg className="w-20 h-20 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" />
            </svg>
          </div>
          <p className="heading-font text-blue-900 font-black uppercase tracking-[0.3em] text-sm">{t.workshop}</p>
        </div>

        <div className="bg-blue-900 p-16 shadow-2xl flex flex-col items-center justify-center text-white transform transition-all hover:-translate-y-2 duration-500">
          <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-xs mb-6">{t.voice}</span>
          <h3 className="text-3xl font-black heading-font tracking-tighter text-blue-400 uppercase">+1 (555) MS-REMTEX</h3>
          <p className="mt-8 text-blue-200 text-sm font-bold tracking-widest uppercase">{t.hours}</p>
        </div>

        <div className="bg-blue-600 p-16 shadow-2xl flex flex-col items-center justify-center text-white transform transition-all hover:-translate-y-2 duration-500">
          <span className="text-blue-100 font-black uppercase tracking-[0.4em] text-xs mb-6">{t.messenger}</span>
          <h3 className="text-3xl font-black heading-font tracking-tighter text-white">@MSRemTex_Tuning</h3>
          <p className="mt-8 text-blue-100 text-sm font-bold tracking-widest uppercase">{t.support}</p>
        </div>
      </div>
      
      <div className="mt-32 p-12 bg-white border border-gray-100 shadow-xl rounded-none text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
        <p className="text-gray-700 text-xl font-medium">{t.headquarters} {t.appointment}</p>
      </div>
    </div>
  );
};

export default Contact;
