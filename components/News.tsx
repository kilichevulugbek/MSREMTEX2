
import React from 'react';

interface NewsProps {
  t: { cars: string; clients: string; hp: string; wins: string; flash: string; awards: string };
}

const News: React.FC<NewsProps> = ({ t }) => {
  const stats = [
    { label: t.cars, value: "500k+" },
    { label: t.clients, value: "200k+" },
    { label: t.hp, value: "1.2M+" },
    { label: t.wins, value: "45" },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-blue-900 rounded-[3rem] p-10 md:p-16 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <svg className="w-96 h-96 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13,3V9H21V3H13M13,21H21V11H13V21M3,21H11V15H3V21M3,13H11V3H3V13Z" />
             </svg>
          </div>
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="heading-font text-5xl md:text-6xl font-black text-blue-400 mb-3">{stat.value}</span>
                <span className="text-blue-100 uppercase text-xs tracking-[0.3em] font-black">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center relative z-10 border-t border-blue-800 pt-8">
            <p className="text-blue-300 text-sm font-medium tracking-wide">
              <span className="text-blue-500 font-black mr-2">{t.flash}</span> 
              {t.awards}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
