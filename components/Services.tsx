
import React from 'react';
import { Service } from '../types';

interface ServicesProps {
  t: { title: string; subtitle: string; tiers: string; list: Service[] };
}

const Services: React.FC<ServicesProps> = ({ t }) => {
  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="text-center mb-24">
        <h2 className="heading-font text-5xl font-black mb-6 uppercase tracking-tight">{t.title}</h2>
        <div className="h-1.5 w-24 bg-blue-400 mx-auto"></div>
        <p className="mt-10 text-blue-200 max-w-3xl mx-auto text-xl font-light leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {t.list.map((service) => (
          <div key={service.id} className="p-12 bg-blue-800/40 border border-blue-700/50 backdrop-blur-md transition-all hover:bg-blue-600/40 hover:scale-[1.05] group duration-500">
            <div className="text-6xl mb-10 transform transition-transform group-hover:scale-110 group-hover:-rotate-6 duration-500 inline-block">
              {service.icon}
            </div>
            <h3 className="heading-font text-2xl font-black mb-6 uppercase tracking-widest">{service.title}</h3>
            <p className="text-blue-100 text-sm leading-relaxed font-medium">
              {service.description}
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-32 text-center py-16 border-t border-blue-800/50">
        <p className="text-blue-400 mb-12 italic text-lg tracking-wide uppercase font-black">{t.tiers}</p>
        <div className="flex flex-wrap justify-center gap-16 text-blue-300 font-black opacity-30 text-2xl uppercase">
          <span>Racing</span>
          <span>Street</span>
          <span>Drift</span>
          <span>Drag</span>
          <span>Endurance</span>
        </div>
      </div>
    </div>
  );
};

export default Services;
