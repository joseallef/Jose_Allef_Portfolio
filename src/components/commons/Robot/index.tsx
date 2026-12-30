'use client';

import React, { useEffect, useRef } from 'react';

interface RobotProps {
  mood: 'lost' | 'searching' | 'broken';
  className?: string;
}

const MAX_LOOK = 9;

export const Robot: React.FC<RobotProps> = ({ mood, className = '' }) => {
  const robotRef = useRef<SVGSVGElement>(null);
  const isBroken = mood === 'broken';
  const isSearching = mood === 'searching';

  // Os olhos acompanham o cursor
  useEffect(() => {
    if (isBroken) return undefined;

    const handlePointerMove = ({ clientX, clientY }: PointerEvent) => {
      const robot = robotRef.current;
      if (!robot) return;

      const { left, top, width, height } = robot.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      const distance = Math.hypot(x, y) || 1;
      const look = Math.min(distance / 20, MAX_LOOK);

      robot.style.setProperty('--look-x', `${(x / distance) * look}px`);
      robot.style.setProperty('--look-y', `${(y / distance) * look}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isBroken]);

  return (
    <svg ref={robotRef} viewBox="0 0 200 210" className={`robot overflow-visible ${className}`} aria-hidden="true">
      <g className={isBroken ? 'robot-broken' : undefined}>
        {/* Antena */}
        <path d={isBroken ? 'M100 48 L108 32 L92 24' : 'M100 48V22'} className="stroke-primary" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={isBroken ? 88 : 100} cy={isBroken ? 22 : 16} r="10" className={`robot-light ${isBroken ? 'fill-red-500' : 'fill-primary-400'}`} />

        {/* Cabeça */}
        <rect x="2" y="98" width="24" height="52" rx="12" className="fill-primary-800" />
        <rect x="174" y="98" width="24" height="52" rx="12" className="fill-primary-800" />
        <rect x="16" y="46" width="168" height="156" rx="52" className="fill-primary" />
        <rect x="34" y="68" width="132" height="108" rx="34" fill="#14101f" />

        {isBroken ? (
          <g className="stroke-red-300" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M60 98l20 20M80 98l-20 20M120 98l20 20M140 98l-20 20" />
            <path d="M74 150l9-8 9 8 9-8 9 8 9-8 7 8" />
          </g>
        ) : (
          <g className="robot-look">
            <g className="robot-blink fill-primary-300">
              <rect x="62" y="96" width="18" height="30" rx="9" />
              {!isSearching && <rect x="120" y="96" width="18" height="30" rx="9" />}
            </g>
            <path d={isSearching ? 'M76 154h16' : 'M88 150q12-10 24 0'} className="stroke-primary-300" strokeWidth="6" strokeLinecap="round" fill="none" />
          </g>
        )}
      </g>

      {/* Lupa, com o olho ampliado */}
      {isSearching && (
        <g className="robot-lens">
          <path d="M156 138L190 172" className="stroke-amber-500" strokeWidth="14" strokeLinecap="round" />
          <circle cx="129" cy="111" r="37" fill="#241a3d" className="stroke-primary-100" strokeWidth="7" />
          <g className="robot-look">
            <rect x="116" y="90" width="26" height="42" rx="13" className="robot-blink fill-primary-300" />
          </g>
          <path d="M106 100q5-12 16-15" className="stroke-white/50" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}

      {isBroken && (
        <g className="robot-spark stroke-amber-500" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M64 14L52 6M66 32l-14 4M116 10l10-8" />
        </g>
      )}
    </svg>
  );
};
