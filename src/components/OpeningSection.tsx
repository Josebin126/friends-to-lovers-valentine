import React from 'react';
import { ChevronDown } from 'lucide-react';
import { AmbientParticles } from './AmbientParticles';
import { EnvelopeAnimation } from './EnvelopeAnimation';
import { RealisticHeartBalloon } from './RealisticHeartBalloon';
import { storyConfig } from '../config/storyConfig';

interface OpeningSectionProps {
  isEnvelopeOpen: boolean;
  onOpenSurprise: () => void;
}

export const OpeningSection: React.FC<OpeningSectionProps> = ({
  isEnvelopeOpen,
  onOpenSurprise,
}) => {
  return (
    <section
      id="opening"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-16 sm:px-8"
    >
      {/* Subtle candlelight atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(181, 18, 50, 0.24) 0%, rgba(65, 10, 23, 0.45) 44%, rgba(37, 6, 13, 0.92) 85%)',
        }}
      />

      {/* Ambient warm floating glowing particles */}
      <AmbientParticles density="rich" />

      {/* Realistic Red Heart-Shaped Foil Balloons floating gracefully in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-gentle-bob absolute left-[4%] top-[18%] hidden opacity-85 sm:block lg:left-[8%] lg:top-[16%]"
          style={{ animationDelay: '0s' }}
        >
          <RealisticHeartBalloon size={92} stringLength={115} variant="cherry" highlightAngle={-12} />
        </div>
        <div
          className="animate-gentle-bob absolute right-[4%] top-[14%] opacity-80 sm:right-[9%] sm:top-[20%]"
          style={{ animationDelay: '1.6s', animationDuration: '7.5s' }}
        >
          <RealisticHeartBalloon size={82} stringLength={105} variant="crimson" highlightAngle={16} />
        </div>
        <div
          className="animate-gentle-bob absolute left-[9%] bottom-[10%] hidden opacity-70 md:block"
          style={{ animationDelay: '2.8s', animationDuration: '8.2s' }}
        >
          <RealisticHeartBalloon size={68} stringLength={90} variant="ruby" highlightAngle={8} />
        </div>
        <div
          className="animate-gentle-bob absolute right-[11%] bottom-[12%] hidden opacity-75 lg:block"
          style={{ animationDelay: '0.9s', animationDuration: '7s' }}
        >
          <RealisticHeartBalloon size={76} stringLength={96} variant="cherry" highlightAngle={-20} />
        </div>
      </div>

      {/* Main Content Frame */}
      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <p className="mb-8 text-center text-xs font-medium tracking-[0.28em] uppercase text-[#C6A36A]">
          {storyConfig.valentineDate} · A Secret Invitation
        </p>

        <EnvelopeAnimation isOpen={isEnvelopeOpen} onOpen={onOpenSurprise} />
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#chapter-friendship"
        className="group relative z-10 mt-12 inline-flex flex-col items-center gap-1.5 text-xs tracking-[0.22em] uppercase text-[#FFF1E5]/65 transition-colors hover:text-[#FFF9F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36A]"
      >
        <span>Scroll slowly</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#C6A36A]" />
      </a>
    </section>
  );
};
