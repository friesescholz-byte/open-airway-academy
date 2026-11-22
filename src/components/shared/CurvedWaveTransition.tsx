import React from 'react';

interface CurvedWaveProps {
  fillNavy?: string;
  className?: string;
}

/**
 * Organische Atem-Wellenübergänge im Open Airway CI (Navy #1C334D + Atem-Cyan #64B2E4).
 * Verleiht Sektionsübergängen ruhige medizinisch-architektonische Kontinuität.
 */
export const BreathWaveTop: React.FC<CurvedWaveProps> = ({
  fillNavy = '#1C334D',
  className = '',
}) => (
  <div className={`w-full overflow-hidden leading-none relative z-20 pointer-events-none -mb-[1px] ${className}`}>
    <svg
      viewBox="0 0 1440 86"
      fill="none"
      preserveAspectRatio="none"
      className="w-full h-14 sm:h-20 lg:h-24 block"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 0,86 L 0,38 C 340,76 660,12 1020,44 C 1220,62 1350,52 1440,36 L 1440,86 Z"
        fill={fillNavy}
      />
      <defs>
        <linearGradient id="oaWaveTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#64B2E4" />
          <stop offset="100%" stopColor="#3E92CA" />
        </linearGradient>
      </defs>
      <path
        d="M 0,38 C 340,76 660,12 1020,44 C 1220,62 1350,52 1440,36"
        stroke="url(#oaWaveTopGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 0,46 C 340,84 660,20 1020,52 C 1220,70 1350,60 1440,44"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
        strokeDasharray="8 6"
      />
    </svg>
  </div>
);

export const BreathWaveBottom: React.FC<CurvedWaveProps> = ({
  fillNavy = '#1C334D',
  className = '',
}) => (
  <div className={`w-full overflow-hidden leading-none relative z-20 pointer-events-none -mt-[1px] ${className}`}>
    <svg
      viewBox="0 0 1440 86"
      fill="none"
      preserveAspectRatio="none"
      className="w-full h-14 sm:h-20 lg:h-24 block"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 0,0 L 0,48 C 340,10 660,74 1020,42 C 1220,24 1350,34 1440,50 L 1440,0 Z"
        fill={fillNavy}
      />
      <defs>
        <linearGradient id="oaWaveBotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#64B2E4" />
          <stop offset="100%" stopColor="#3E92CA" />
        </linearGradient>
      </defs>
      <path
        d="M 0,48 C 340,10 660,74 1020,42 C 1220,24 1350,34 1440,50"
        stroke="url(#oaWaveBotGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 0,40 C 340,2 660,66 1020,34 C 1220,16 1350,26 1440,42"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
        strokeDasharray="8 6"
      />
    </svg>
  </div>
);

export const BreathWaveLightDivider: React.FC<{
  fillColor?: string;
  className?: string;
}> = ({ fillColor = '#FFFFFF', className = '' }) => (
  <div className={`w-full overflow-hidden leading-none relative z-20 pointer-events-none -mb-[1px] ${className}`}>
    <svg
      viewBox="0 0 1440 60"
      fill="none"
      preserveAspectRatio="none"
      className="w-full h-10 sm:h-14 lg:h-16 block"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 0,60 L 0,25 C 360,50 720,12 1080,35 C 1240,45 1360,38 1440,22 L 1440,60 Z"
        fill={fillColor}
      />
      <defs>
        <linearGradient id="oaWaveLightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#64B2E4" />
          <stop offset="100%" stopColor="#2B4C6F" />
        </linearGradient>
      </defs>
      <path
        d="M 0,25 C 360,50 720,12 1080,35 C 1240,45 1360,38 1440,22"
        stroke="url(#oaWaveLightGrad)"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M 0,31 C 360,56 720,18 1080,41 C 1240,51 1360,44 1440,28"
        stroke="rgba(43, 76, 111, 0.16)"
        strokeWidth="1"
        strokeDasharray="6 5"
      />
    </svg>
  </div>
);
