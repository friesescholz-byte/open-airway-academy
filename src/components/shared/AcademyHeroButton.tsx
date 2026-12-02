import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../constants/assets';

interface AcademyHeroButtonProps {
  to?: string;
  onClick?: () => void;
  text?: string;
  subText?: string;
  className?: string;
}

/**
 * Taktiler 3D-Hero-Button mit offiziellem transparentem Open-Airway-Emblem
 * und hauchdünnem, zurückhaltendem Airflow (Text bleibt jederzeit gestochen scharf).
 */
export const AcademyHeroButton: React.FC<AcademyHeroButtonProps> = ({
  to = '/kurse/',
  onClick,
  text = 'Kurse & Termine',
  subText,
  className = '',
}) => {
  return (
    <Link
      to={to}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group relative inline-flex w-full sm:w-auto items-center select-none focus:outline-none filter drop-shadow-[0_12px_24px_rgba(28,51,77,0.16)] active:drop-shadow-[0_4px_8px_rgba(28,51,77,0.22)] ${className}`}
    >
      <div className="relative w-full sm:w-[356px] h-[70px] sm:h-[72px] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 active:translate-y-[4px]">
        {/* 1. Physischer 3D-Sockel & Architektonischer Chassis-Pfad */}
        <svg
          className="absolute inset-0 w-full h-full overflow-visible"
          viewBox="0 0 380 76"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Verlauf maskiert die Mitte leicht ab, sodass Text 100% lesbar bleibt */}
            <linearGradient id="oaAirflowRestGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.30" />
              <stop offset="22%" stopColor="#64B2E4" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#64B2E4" stopOpacity="0.06" />
              <stop offset="82%" stopColor="#64B2E4" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FCDC34" stopOpacity="0.38" />
            </linearGradient>
            <linearGradient id="oaAirflowHoverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7CC4F0" stopOpacity="0.72" />
              <stop offset="22%" stopColor="#7CC4F0" stopOpacity="0.22" />
              <stop offset="52%" stopColor="#7CC4F0" stopOpacity="0.12" />
              <stop offset="82%" stopColor="#FCDC34" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FCDC34" stopOpacity="0.82" />
            </linearGradient>
          </defs>

          {/* Sockel-Extrusion */}
          <path
            d="M 24,6 L 340,6 L 376,26 L 376,54 A 18 18 0 0 1 358,72 L 24,72 A 22 22 0 0 1 2,50 L 2,28 A 22 22 0 0 1 24,6 Z"
            className="fill-[#1C334D] group-hover:fill-[#0F2033] transition-colors duration-300"
          />
          {/* Frontfläche */}
          <path
            d="M 24,1 L 340,1 L 376,21 L 376,49 A 18 18 0 0 1 358,67 L 24,67 A 22 22 0 0 1 2,45 L 2,23 A 22 22 0 0 1 24,1 Z"
            className="fill-[#2B4C6F] group-hover:fill-[#1C334D] stroke-[#64B2E4] group-hover:stroke-[#8AC8EE] transition-colors duration-300"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Dezenter gelber Akzent entlang der abgeschrägten Ecke oben rechts */}
          <path
            d="M 332,1 L 340,1 L 376,21 L 376,28"
            stroke="#FCDC34"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-75 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* 4 hauchdünne, sehr dezente Airflow-Grundlinien */}
          <path
            d="M 56,22 C 130,11 226,14 358,21"
            stroke="url(#oaAirflowRestGrad)"
            strokeWidth="0.65"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <path
            d="M 58,31 C 138,24 235,28 364,31"
            stroke="url(#oaAirflowRestGrad)"
            strokeWidth="0.7"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <path
            d="M 57,39 C 142,49 240,42 360,43"
            stroke="url(#oaAirflowRestGrad)"
            strokeWidth="0.65"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <path
            d="M 53,48 C 136,59 252,55 352,53"
            stroke="url(#oaAirflowRestGrad)"
            strokeWidth="0.55"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />

          {/* Sanfter Airflow beim Hover (dezent verlaufend, verdeckt niemals Text) */}
          <path
            d="M 56,22 C 130,11 226,14 358,21"
            stroke="url(#oaAirflowHoverGrad)"
            strokeWidth="0.85"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="airway-flow-stream"
          />
          <path
            d="M 58,31 C 138,24 235,28 364,31"
            stroke="url(#oaAirflowHoverGrad)"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="airway-flow-stream airway-flow-stream-delay-1"
          />
          <path
            d="M 57,39 C 142,49 240,42 360,43"
            stroke="url(#oaAirflowHoverGrad)"
            strokeWidth="0.85"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="airway-flow-stream airway-flow-stream-delay-2"
          />
          <path
            d="M 53,48 C 136,59 252,55 352,53"
            stroke="url(#oaAirflowHoverGrad)"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="airway-flow-stream airway-flow-stream-delay-3"
          />
        </svg>

        {/* 2. Button Inhalt mit dem echten transparenten Open-Airway-Logo */}
        <div className="relative z-10 h-[65px] px-5 sm:px-6 flex items-center justify-between gap-3.5">
          <div className="flex items-center gap-3.5">
            <img
              src={ASSETS.emblemBtn}
              alt=""
              aria-hidden="true"
              className="w-10 h-10 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
            />

            <div className="text-left">
              <div className="font-display text-white font-bold text-[17px] sm:text-[18.5px] tracking-tight leading-none">
                {text}
              </div>
              {subText && (
                <div className="text-[#B6DDF7] text-[11px] font-semibold tracking-wide mt-1">
                  {subText}
                </div>
              )}
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#FCDC34] group-hover:translate-x-1 transition-all flex-shrink-0" />
        </div>
      </div>
    </Link>
  );
};
