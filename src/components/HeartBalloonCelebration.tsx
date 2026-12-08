import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { RealisticHeartBalloon } from './RealisticHeartBalloon';
import { FinalMessageCard } from './FinalMessageCard';

interface HeartBalloonCelebrationProps {
  onClose: () => void;
}

interface BalloonFlight {
  id: number;
  leftPercent: number;
  size: number;
  stringLength: number;
  duration: number;
  delay: number;
  swayDuration: number;
  swayAmp: string;
  driftX: string;
  startRot: string;
  endRot: string;
  variant: 'cherry' | 'crimson' | 'ruby';
  layer: 'back' | 'mid' | 'front';
  highlightAngle: number;
}

interface ConfettiPiece {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  confX: string;
  color: string;
}

interface GlowingHeart {
  id: number;
  leftPercent: number;
  topPercent: number;
  size: number;
  duration: string;
  delay: string;
}

/**
 * Full-screen Red Heart Balloon Celebration triggered when YES is clicked.
 * Smoothly transitions background to rich deep cherry red and launches
 * multi-depth realistic glossy metallic heart-shaped foil balloons rising
 * continuously from bottom to top with hanging strings, gentle sway,
 * glowing heart motes, and subtle foil confetti.
 */
export const HeartBalloonCelebration: React.FC<HeartBalloonCelebrationProps> = ({
  onClose,
}) => {
  const balloons = useMemo<BalloonFlight[]>(() => {
    const variants: ('cherry' | 'crimson' | 'ruby')[] = [
      'cherry',
      'ruby',
      'crimson',
    ];
    const layers: ('back' | 'mid' | 'front')[] = ['back', 'mid', 'front'];

    return Array.from({ length: 24 }, (_, idx) => {
      const layer = layers[idx % 3];
      const size =
        layer === 'back'
          ? 56 + (idx % 4) * 8
          : layer === 'mid'
            ? 88 + (idx % 4) * 10
            : 120 + (idx % 3) * 14;

      const duration =
        layer === 'back'
          ? 15 + (idx % 4) * 1.6
          : layer === 'mid'
            ? 12 + (idx % 4) * 1.4
            : 9.5 + (idx % 3) * 1.3;

      // Negative delays stagger balloons immediately from bottom & lower mid-screen
      const delay = idx < 10 ? -(idx * 0.85) : (idx - 10) * 0.75;

      return {
        id: idx,
        leftPercent: ((idx * 17 + 4) % 94) + 1,
        size,
        stringLength: Math.round(size * 1.2),
        duration,
        delay,
        swayDuration: 3.4 + (idx % 4) * 0.75,
        swayAmp: `${(idx % 2 === 0 ? 1 : -1) * (12 + (idx % 4) * 5)}px`,
        driftX: `${(idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 9)}px`,
        startRot: `${(idx % 2 === 0 ? -1 : 1) * (3 + (idx % 3))}deg`,
        endRot: `${(idx % 2 === 0 ? 1 : -1) * (4 + (idx % 3))}deg`,
        variant: variants[idx % variants.length],
        layer,
        highlightAngle: ((idx * 19) % 44) - 22,
      };
    });
  }, []);

  const confetti = useMemo<ConfettiPiece[]>(() => {
    const colors = ['#F4D89A', '#C6A36A', '#F2A6B5', '#FFF1E5', '#FF6B85'];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      leftPercent: (i * 13 + 3) % 97,
      size: 6 + (i % 5) * 2,
      duration: 6.5 + (i % 5) * 1.2,
      delay: (i % 8) * 0.75,
      confX: `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 14)}px`,
      color: colors[i % colors.length],
    }));
  }, []);

  const glowingHearts = useMemo<GlowingHeart[]>(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      leftPercent: (i * 19 + 6) % 92,
      topPercent: 18 + ((i * 23) % 72),
      size: 10 + (i % 4) * 3,
      duration: `${7 + (i % 4) * 1.5}s`,
      delay: `${(i % 5) * 0.9}s`,
    }));
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Valentine Proposal Celebration"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto overflow-x-hidden px-4 py-12"
      style={{
        background:
          'radial-gradient(ellipse 85% 75% at 50% 42%, #D4173D 0%, #B51232 34%, #7A0B22 72%, #3B0410 100%)',
      }}
    >
      {/* Subtle cherry satin sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 25% 20%, rgba(255, 196, 209, 0.25), transparent 50%)',
        }}
      />

      {/* Glowing small hearts floating between balloons */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {glowingHearts.map((h) => (
          <div
            key={h.id}
            className="animate-particle-float absolute"
            style={
              {
                left: `${h.leftPercent}%`,
                top: `${h.topPercent}%`,
                '--p-dur': h.duration,
                animationDelay: h.delay,
              } as React.CSSProperties
            }
          >
            <svg
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill="#FFD1DC"
              className="opacity-70 drop-shadow-[0_0_10px_rgba(255,214,224,0.85)]"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
      </div>

      {/* Subtle gold & crimson foil confetti */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {confetti.map((piece) => (
          <span
            key={piece.id}
            className="absolute block rounded-[1px]"
            style={
              {
                left: `${piece.leftPercent}%`,
                top: '-4%',
                width: piece.size,
                height: Math.round(piece.size * 0.55),
                backgroundColor: piece.color,
                boxShadow: '0 0 6px rgba(255, 232, 185, 0.45)',
                '--conf-x': piece.confX,
                animation: `confettiDrift ${piece.duration}s linear ${piece.delay}s infinite`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Back & Mid-layer Rising Metallic Red Heart Foil Balloons (behind final card) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {balloons
          .filter((b) => b.layer !== 'front')
          .map((b) => (
            <div
              key={b.id}
              className="absolute bottom-0"
              style={
                {
                  left: `${b.leftPercent}%`,
                  opacity: b.layer === 'back' ? 0.72 : 0.92,
                  filter: b.layer === 'back' ? 'blur(0.4px)' : undefined,
                  '--drift-x': b.driftX,
                  '--start-rot': b.startRot,
                  '--end-rot': b.endRot,
                  animation: `celebrationRise ${b.duration}s linear ${b.delay}s infinite`,
                } as React.CSSProperties
              }
            >
              <div
                style={
                  {
                    '--sway-amp': b.swayAmp,
                    animation: `celebrationSway ${b.swayDuration}s ease-in-out infinite`,
                  } as React.CSSProperties
                }
              >
                <RealisticHeartBalloon
                  size={b.size}
                  stringLength={b.stringLength}
                  variant={b.variant}
                  highlightAngle={b.highlightAngle}
                />
              </div>
            </div>
          ))}
      </div>

      {/* Centered Final Celebration Message Card */}
      <FinalMessageCard onBackToStory={onClose} />

      {/* Foreground Side-Edge Rising Heart Balloons for true 3D depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {balloons
          .filter((b) => b.layer === 'front')
          .map((b, i) => {
            // Keep foreground balloons framed near left/right edges so card stays crisp & readable
            const edgeLeft = i % 2 === 0 ? 2 + (i % 3) * 5 : 80 + (i % 3) * 5;
            return (
              <div
                key={b.id}
                className="absolute bottom-0 hidden sm:block"
                style={
                  {
                    left: `${edgeLeft}%`,
                    '--drift-x': b.driftX,
                    '--start-rot': b.startRot,
                    '--end-rot': b.endRot,
                    animation: `celebrationRise ${b.duration}s linear ${b.delay}s infinite`,
                  } as React.CSSProperties
                }
              >
                <div
                  style={
                    {
                      '--sway-amp': b.swayAmp,
                      animation: `celebrationSway ${b.swayDuration}s ease-in-out infinite`,
                    } as React.CSSProperties
                  }
                >
                  <RealisticHeartBalloon
                    size={b.size}
                    stringLength={b.stringLength}
                    variant={b.variant}
                    highlightAngle={b.highlightAngle}
                  />
                </div>
              </div>
            );
          })}
      </div>
    </motion.div>
  );
};
