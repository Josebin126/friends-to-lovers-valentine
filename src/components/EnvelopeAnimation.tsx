import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { storyConfig } from '../config/storyConfig';

interface EnvelopeAnimationProps {
  isOpen: boolean;
  onOpen: () => void;
}

/**
 * Tactile cream & burgundy-trimmed envelope with an embossed golden heart wax seal.
 * Clicking "Open My Surprise" unseals the wax, lifts the flap, slides out the
 * cream parchment preview, and invites the visitor into Chapter One.
 */
export const EnvelopeAnimation: React.FC<EnvelopeAnimationProps> = ({
  isOpen,
  onOpen,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative mx-auto flex w-full max-w-[500px] flex-col items-center">
      {/* Unfolded preview parchment emerging smoothly above envelope */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 70, scaleY: 0.55 }}
            animate={{ opacity: 1, y: -18, scaleY: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="parchment-paper deckled-edge relative z-20 -mb-14 w-[90%] origin-bottom rounded-sm border border-[#C6A36A]/45 px-6 py-7 text-center sm:px-8 sm:py-8"
          >
            <div className="mx-auto mb-3 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#8E102B]/55 to-transparent" />
            <p className="font-script text-2xl text-[#8E102B] sm:text-3xl">
              {storyConfig.opening.salutation}
            </p>
            <p className="mt-3 font-serif-letter text-base leading-relaxed text-[#410A17] sm:text-lg">
              {storyConfig.opening.insidePreview}
            </p>
            <div className="mx-auto mt-4 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C6A36A]/70 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Envelope Body */}
      <motion.div
        animate={
          isOpen
            ? { y: 12, scale: 0.98 }
            : isHovered
              ? { y: -6, rotate: -0.6 }
              : { y: [0, -5, 0] }
        }
        transition={
          isOpen
            ? { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
            : isHovered
              ? { duration: 0.3 }
              : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative z-10 w-full max-w-[440px]"
        style={{ perspective: 1200 }}
      >
        <div className="relative aspect-[1.48/1] w-full overflow-hidden rounded-[6px] border-2 border-[#7E0D25] bg-[#FFF1E5] shadow-[0_32px_70px_-14px_rgba(8,1,3,0.9),0_0_0_1px_rgba(198,163,106,0.35)]">
          {/* Paper grain texture inside envelope */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.65), rgba(227,199,173,0.4))',
            }}
          />

          {/* Burgundy decorative inner frame */}
          <div className="pointer-events-none absolute inset-2.5 rounded-[3px] border border-[#8E102B]/35" />
          <div className="pointer-events-none absolute inset-3.5 rounded-[2px] border border-[#C6A36A]/45" />

          {/* Left & Right envelope side folds */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 440 297"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Left fold */}
            <polygon
              points="0,0 220,152 0,297"
              fill="#F7E3D1"
              stroke="#8E102B"
              strokeOpacity="0.24"
              strokeWidth="1.5"
            />
            {/* Right fold */}
            <polygon
              points="440,0 220,152 440,297"
              fill="#F4DEC9"
              stroke="#8E102B"
              strokeOpacity="0.24"
              strokeWidth="1.5"
            />
            {/* Bottom fold */}
            <polygon
              points="0,297 220,136 440,297"
              fill="#FFF4EA"
              stroke="#7E0D25"
              strokeOpacity="0.32"
              strokeWidth="1.8"
            />
            {/* Burgundy trim piping along bottom triangle */}
            <polyline
              points="8,292 220,143 432,292"
              fill="none"
              stroke="#8E102B"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
          </svg>

          {/* Animated Top Triangular Flap */}
          <motion.div
            initial={false}
            animate={
              isOpen
                ? { rotateX: 175, opacity: 0.25 }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[58%]"
          >
            <svg
              className="h-full w-full drop-shadow-[0_10px_14px_rgba(37,6,13,0.28)]"
              viewBox="0 0 440 172"
              preserveAspectRatio="none"
            >
              <polygon
                points="0,0 440,0 220,168"
                fill="#FCEBDC"
                stroke="#7E0D25"
                strokeWidth="2"
              />
              <polyline
                points="12,5 220,158 428,5"
                fill="none"
                stroke="#C6A36A"
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Golden Wax Seal with Engraved Heart */}
          <motion.button
            type="button"
            onClick={!isOpen ? onOpen : undefined}
            aria-label={isOpen ? 'Envelope unsealed' : 'Break golden wax seal to open surprise'}
            animate={
              isOpen
                ? { scale: 0.68, y: -36, opacity: 0, rotate: 28 }
                : { scale: 1, y: 0, opacity: 1, rotate: 0 }
            }
            whileHover={!isOpen ? { scale: 1.07 } : undefined}
            whileTap={!isOpen ? { scale: 0.95 } : undefined}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute left-1/2 top-[53%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36A] ${
              isOpen ? 'pointer-events-none' : 'cursor-pointer'
            }`}
          >
            <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_6px_12px_rgba(25,4,8,0.55)]">
              <defs>
                <radialGradient id="waxGold" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#F2D9A0" />
                  <stop offset="42%" stopColor="#C6A36A" />
                  <stop offset="82%" stopColor="#8B6933" />
                  <stop offset="100%" stopColor="#5D431D" />
                </radialGradient>
              </defs>
              {/* Organic irregular wax seal edge */}
              <path
                d="M50 5 C62 4, 72 9, 80 15 C88 22, 95 33, 95 47 C96 60, 90 73, 81 82 C72 91, 59 96, 47 95 C34 94, 21 89, 13 79 C5 69, 3 56, 5 43 C7 30, 14 19, 24 12 C32 6, 41 6, 50 5 Z"
                fill="url(#waxGold)"
              />
              {/* Inner impressed ring */}
              <circle
                cx="50"
                cy="50"
                r="31"
                fill="none"
                stroke="#6C4E22"
                strokeWidth="2.2"
                strokeOpacity="0.65"
              />
              <circle
                cx="50"
                cy="50"
                r="29"
                fill="none"
                stroke="#F5DFB0"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              {/* Embossed small heart */}
              <path
                d="M50 64 C49 63, 33 52, 33 41 C33 35.5, 37.5 31.5, 42.5 31.5 C46 31.5, 48.8 33.5, 50 36 C51.2 33.5, 54 31.5, 57.5 31.5 C62.5 31.5, 67 35.5, 67 41 C67 52, 51 63, 50 64 Z"
                fill="#7D5C29"
                stroke="#F4DDA8"
                strokeOpacity="0.5"
                strokeWidth="1"
              />
            </svg>
          </motion.button>

          {/* Engraved address line on bottom fold */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center">
            <p className="font-script text-lg tracking-wide text-[#5E0C1D]/90 sm:text-xl">
              {storyConfig.recipientName}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Salutation, subtitle & Primary CTA */}
      <div className="mt-8 text-center">
        <h1 className="font-display text-3xl font-medium tracking-tight text-[#FFF9F5] sm:text-5xl">
          {storyConfig.opening.salutation}
        </h1>
        <p className="mt-3 font-serif-letter text-lg italic text-[#FFF1E5]/85 sm:text-2xl">
          {storyConfig.opening.subtitle}
        </p>

        {!isOpen ? (
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C6A36A]/60 bg-gradient-to-r from-[#8E102B] via-[#B51232] to-[#8E102B] px-8 py-3.5 text-sm font-medium tracking-wide text-[#FFF9F5] shadow-[0_14px_34px_rgba(181,18,50,0.48)] transition-all hover:border-[#E2C28A] hover:shadow-[0_18px_42px_rgba(181,18,50,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36A] whitespace-nowrap"
          >
            <span>{storyConfig.opening.ctaLabel}</span>
          </motion.button>
        ) : (
          <motion.a
            href="#chapter-friendship"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-7 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C6A36A]/55 bg-[#410A17]/80 px-7 py-3 text-sm font-medium tracking-wide text-[#FFF1E5] transition-colors hover:bg-[#5B0E20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36A] whitespace-nowrap"
          >
            Begin Reading Chapter I
          </motion.a>
        )}
      </div>
    </div>
  );
};
