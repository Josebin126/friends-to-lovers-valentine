import React from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  kind: 'glow' | 'heart';
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '8%', top: '76%', size: 6, duration: '9s', delay: '0s', kind: 'glow' },
  { id: 2, left: '16%', top: '62%', size: 11, duration: '11s', delay: '1.2s', kind: 'heart' },
  { id: 3, left: '25%', top: '84%', size: 4, duration: '8.5s', delay: '2.4s', kind: 'glow' },
  { id: 4, left: '37%', top: '72%', size: 10, duration: '10.5s', delay: '0.8s', kind: 'heart' },
  { id: 5, left: '49%', top: '86%', size: 5, duration: '9.5s', delay: '3.1s', kind: 'glow' },
  { id: 6, left: '61%', top: '78%', size: 12, duration: '12s', delay: '1.8s', kind: 'heart' },
  { id: 7, left: '74%', top: '68%', size: 5, duration: '8.8s', delay: '0.5s', kind: 'glow' },
  { id: 8, left: '83%', top: '82%', size: 10, duration: '11.2s', delay: '2.9s', kind: 'heart' },
  { id: 9, left: '91%', top: '64%', size: 6, duration: '9.2s', delay: '1.5s', kind: 'glow' },
  { id: 10, left: '44%', top: '58%', size: 4, duration: '10s', delay: '4.2s', kind: 'glow' },
];

export const AmbientParticles: React.FC<{ density?: 'subtle' | 'rich' }> = ({
  density = 'subtle',
}) => {
  const list = density === 'subtle' ? PARTICLES.slice(0, 7) : PARTICLES;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {list.map((p) => (
        <div
          key={p.id}
          className="animate-particle-float absolute"
          style={
            {
              left: p.left,
              top: p.top,
              '--p-dur': p.duration,
              animationDelay: p.delay,
            } as React.CSSProperties
          }
        >
          {p.kind === 'glow' ? (
            <span
              className="block rounded-full bg-[#F5D399]/70 blur-[0.5px]"
              style={{
                width: p.size,
                height: p.size,
                boxShadow: '0 0 12px 2px rgba(198, 163, 106, 0.55)',
              }}
            />
          ) : (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="#F2A6B5"
              className="opacity-55 drop-shadow-[0_0_8px_rgba(242,166,181,0.55)]"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * Delicate minimal butterfly ornament (strictly non-floral decorative accent).
 */
export const DelicateButterfly: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 48 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M23.5 18 C17 7, 5 5, 4 14 C3 21, 13 24, 22 21 C14 25, 9 32, 14 35 C18 37, 22 31, 23.5 24"
      stroke="#C6A36A"
      strokeWidth="1.2"
      fill="#C6A36A"
      fillOpacity="0.14"
    />
    <path
      d="M24.5 18 C31 7, 43 5, 44 14 C45 21, 35 24, 26 21 C34 25, 39 32, 34 35 C30 37, 26 31, 24.5 24"
      stroke="#C6A36A"
      strokeWidth="1.2"
      fill="#C6A36A"
      fillOpacity="0.14"
    />
    <path
      d="M24 12 L24 31 M24 14 C22 10, 19 8, 17 7 M24 14 C26 10, 29 8, 31 7"
      stroke="#C6A36A"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);
