
import React from 'react';
import { Vehicle } from '../types';

interface VehiclesProps {
  t: { title_preview: string; title_full: string; subtitle: string; masterpieces: string; cert: string; premium: string; more: string };
  data: Vehicle[];
  previewOnly?: boolean;
  onShowMore?: () => void;
}

const Vehicles: React.FC<VehiclesProps> = ({ t, data, previewOnly, onShowMore }) => {
  const displayVehicles = previewOnly ? data.slice(0, 4) : data;

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <div className="text-left">
          <h2 className="heading-font text-5xl font-black text-blue-900 mb-6 uppercase tracking-tight">
            {previewOnly ? t.title_preview : t.title_full}
          </h2>
          <div className="h-1.5 w-24 bg-blue-500"></div>
          <p className="mt-8 text-gray-600 max-w-2xl text-lg leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>
        {!previewOnly && (
          <div className="mt-10 md:mt-0 flex items-center space-x-4">
            <div className="w-12 h-[2px] bg-blue-100"></div>
            <span className="text-sm font-black text-blue-500 uppercase tracking-[0.3em]">{t.masterpieces}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-16">
        {displayVehicles.map((vehicle) => (
          <div key={vehicle.id} className="group relative bg-white border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl flex flex-col h-full portrait-card">
            <div className="relative h-[380px] w-full overflow-hidden shrink-0">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow bg-white border-t-0 border border-gray-50">
              <h3 className="heading-font text-2xl font-black text-blue-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">{vehicle.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow font-medium">
                {vehicle.description}
              </p>
              <div className="pt-6 border-t border-gray-100 flex justify-between items-center shrink-0">
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{t.cert}</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase">{t.premium}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {previewOnly && onShowMore && (
        <div className="mt-24 text-center">
          <button
            onClick={onShowMore}
            className="group relative inline-flex items-center space-x-6 bg-blue-900 text-white px-16 py-6 font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all duration-500 shadow-xl overflow-hidden"
          >
            <span className="relative z-10">{t.more}</span>
            <svg className="w-6 h-6 transition-transform group-hover:translate-x-3 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <div className="absolute top-0 -left-full w-full h-full bg-blue-500 transition-all duration-500 group-hover:left-0"></div>
          </button>
        </div>
      )}
    </div>
  );
};

export default Vehicles;
