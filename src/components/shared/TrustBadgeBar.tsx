import React from 'react';
import { Award, Globe2, Stethoscope, Lock } from 'lucide-react';

export const TrustBadgeBar: React.FC = () => {
  const pillars = [
    {
      icon: Award,
      title: 'Teilnahmezertifikat',
      sub: 'Inkl. Kursverpflegung & Nachweis',
    },
    {
      icon: Globe2,
      title: 'Internationale Referenten',
      sub: 'Zahnmedizin · KFO · HNO · Atmung',
    },
    {
      icon: Stethoscope,
      title: 'Praxisorientierte Module',
      sub: 'Einzeln buchbar · ab 3: 100 € Rabatt',
    },
    {
      icon: Lock,
      title: 'Geschützter Campus',
      sub: 'Video-Replays & Praxisvorlagen',
    },
  ];

  return (
    <div className="relative w-full">
      <div className="relative z-10 bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-slate-200/90 border-b-[4px] border-b-slate-300 shadow-[0_20px_50px_-15px_rgba(28,51,77,0.12)] p-2.5 sm:p-4 transition-all duration-300 hover:border-b-[#64B2E4]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {pillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="group relative flex items-center gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-300 hover:bg-[#F7FAFC] hover:-translate-y-0.5 cursor-default"
              >
                <div className="relative flex-shrink-0 w-12 h-12 rounded-xl bg-[#EBF5FC] text-[#2B4C6F] border border-[#64B2E4]/30 flex items-center justify-center shadow-xs group-hover:bg-[#2B4C6F] group-hover:text-white group-hover:border-[#2B4C6F] group-hover:scale-105 transition-all duration-300">
                  <IconComp className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] sm:text-base font-extrabold tracking-tight text-[#181716] leading-snug">
                    {item.title}
                  </div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
