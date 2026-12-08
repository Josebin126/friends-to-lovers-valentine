import React, { useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { DelicateButterfly } from './AmbientParticles';

interface InteractiveEnvelopeLetterProps {
  isOpen: boolean;
  onToggle: () => void;
  numberLabel?: string;
  title: string;
  subtitle?: string;
  salutation?: string;
  paragraphs: string[];
  boldParagraphIndex?: number;
  signOff?: string;
  variant?: 'burgundy' | 'cream';
  size?: 'large' | 'standard';
}

/**
 * Reusable click-to-open vintage envelope & unfolding cream parchment letter.
 * Remains sealed by default until clicked by the visitor; clicking opens only
 * that specific letter with a wax-seal unsealing, envelope flap lift, and
 * smooth parchment unfold + gentle text fade-in.
 */
export const InteractiveEnvelopeLetter: React.FC<InteractiveEnvelopeLetterProps> = ({
  isOpen,
  onToggle,
  numberLabel,
  title,
  subtitle,
  salutation,
  paragraphs,
  boldParagraphIndex,
  signOff,
  variant = 'burgundy',
  size = 'standard',
}) => {
  const uid = useId().replace(/:/g, '');
  const isBurgundy = variant === 'burgundy';

  return (
    <div className="relative mx-auto w-full">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="closed-envelope"
            type="button"
            onClick={onToggle}
            data-clickable-envelope="true"
            aria-expanded={false}
            aria-label={`Open letter: ${title}`}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative mx-auto block w-full cursor-pointer overflow-hidden rounded-[6px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36A] ${
              size === 'large' ? 'max-w-xl' : 'max-w-lg'
            }`}
          >
            <div
              className={`relative aspect-[1.62/1] w-full overflow-hidden rounded-[6px] border shadow-[0_24px_55px_-12px_rgba(10,1,4,0.85)] transition-shadow duration-300 group-hover:shadow-[0_30px_68px_-10px_rgba(181,18,50,0.42)] ${
                isBurgundy
                  ? 'border-[#C6A36A]/50 bg-gradient-to-br from-[#680B20] via-[#460715] to-[#26040B]'
                  : 'border-[#8E102B]/55 bg-[#FFF1E5]'
              }`}
            >
              {/* Inner hairline border */}
              <div
                className={`pointer-events-none absolute inset-3 rounded-[3px] border ${
                  isBurgundy ? 'border-[#C6A36A]/30' : 'border-[#8E102B]/25'
                }`}
              />

              {/* Envelope triangular flap & side folds */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 460 284"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon
                  points="0,0 230,148 0,284"
                  fill={isBurgundy ? '#4E0818' : '#F6E2CF'}
                  fillOpacity={isBurgundy ? '0.65' : '0.9'}
                  stroke="#C6A36A"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
                <polygon
                  points="460,0 230,148 460,284"
                  fill={isBurgundy ? '#470715' : '#F3DCC7'}
                  fillOpacity={isBurgundy ? '0.65' : '0.9'}
                  stroke="#C6A36A"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
                <polygon
                  points="0,284 230,132 460,284"
                  fill={isBurgundy ? '#590A1C' : '#FFF4EA'}
                  fillOpacity={isBurgundy ? '0.78' : '0.95'}
                  stroke="#C6A36A"
                  strokeOpacity="0.38"
                  strokeWidth="1.4"
                />
                {/* Top sealed flap */}
                <polygon
                  points="0,0 460,0 230,160"
                  fill={isBurgundy ? '#780D25' : '#FCEBDC'}
                  stroke="#C6A36A"
                  strokeOpacity="0.48"
                  strokeWidth="1.6"
                />
                <polyline
                  points="14,6 230,149 446,6"
                  fill="none"
                  stroke="#C6A36A"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>

              {/* Top metadata line */}
              <div className="relative z-10 flex items-center justify-between px-6 pt-5 sm:px-8 sm:pt-6">
                <span
                  className={`text-[11px] font-medium tracking-[0.24em] uppercase ${
                    isBurgundy ? 'text-[#C6A36A]' : 'text-[#8E102B]'
                  }`}
                >
                  {numberLabel ?? 'Sealed Letter'}
                </span>
                <span
                  className={`text-[11px] tracking-[0.16em] uppercase transition-transform duration-300 group-hover:translate-x-0.5 ${
                    isBurgundy ? 'text-[#FFF1E5]/75' : 'text-[#5E0C1D]/75'
                  }`}
                >
                  Click to open
                </span>
              </div>

              {/* Golden Wax Seal centered on flap tip */}
              <div className="absolute left-1/2 top-[54%] z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full drop-shadow-[0_6px_14px_rgba(15,2,5,0.65)]"
                >
                  <defs>
                    <radialGradient id={`letterSealGold-${uid}`} cx="35%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#F5DDA6" />
                      <stop offset="45%" stopColor="#C6A36A" />
                      <stop offset="85%" stopColor="#88652E" />
                      <stop offset="100%" stopColor="#583F1A" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M50 5 C62 4, 72 9, 80 15 C88 22, 95 33, 95 47 C96 60, 90 73, 81 82 C72 91, 59 96, 47 95 C34 94, 21 89, 13 79 C5 69, 3 56, 5 43 C7 30, 14 19, 24 12 C32 6, 41 6, 50 5 Z"
                    fill={`url(#letterSealGold-${uid})`}
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="30"
                    fill="none"
                    stroke="#674A1E"
                    strokeWidth="2"
                    strokeOpacity="0.65"
                  />
                  <path
                    d="M50 64 C49 63, 33 52, 33 41 C33 35.5, 37.5 31.5, 42.5 31.5 C46 31.5, 48.8 33.5, 50 36 C51.2 33.5, 54 31.5, 57.5 31.5 C62.5 31.5, 67 35.5, 67 41 C67 52, 51 63, 50 64 Z"
                    fill="#6E4E1E"
                    stroke="#F4DDA8"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Letter Title & Subtitle on bottom fold */}
              <div className="absolute inset-x-0 bottom-5 z-10 px-6 text-center sm:bottom-6">
                <h3
                  className={`font-display text-xl font-medium sm:text-2xl ${
                    isBurgundy ? 'text-[#FFF9F5]' : 'text-[#410A17]'
                  }`}
                >
                  {title}
                </h3>
                {subtitle && (
                  <p
                    className={`mt-1 font-script text-lg sm:text-xl ${
                      isBurgundy ? 'text-[#F2A6B5]' : 'text-[#8E102B]'
                    }`}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, scaleY: 0.45, y: 26 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scaleY: 0.65, y: 14 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="relative"
          >
            {/* Open Burgundy Envelope Lip peeking behind top of unfolded parchment */}
            <div
              aria-hidden="true"
              className="mx-auto -mb-3 h-7 w-[92%] rounded-t-[6px] border border-b-0 border-[#C6A36A]/45 bg-gradient-to-b from-[#6B0C21] to-[#3B0612] shadow-md"
            />

            <div
              className={`parchment-paper deckled-edge relative mx-auto border border-[#C6A36A]/55 ${
                size === 'large'
                  ? 'max-w-2xl px-7 py-12 sm:px-14 sm:py-16'
                  : 'px-7 py-9 sm:px-11 sm:py-11'
              }`}
            >
              {/* Burgundy & Golden Hairline Borders */}
              <div className="pointer-events-none absolute inset-4 border border-[#8E102B]/30 sm:inset-5" />
              <div className="pointer-events-none absolute inset-6 border border-[#C6A36A]/45 sm:inset-7" />

              {/* Golden corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-5 h-4 w-4 border-l-2 border-t-2 border-[#C6A36A] sm:left-6 sm:top-6"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-5 h-4 w-4 border-r-2 border-t-2 border-[#C6A36A] sm:right-6 sm:top-6"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-5 h-4 w-4 border-b-2 border-l-2 border-[#C6A36A] sm:bottom-6 sm:left-6"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-5 h-4 w-4 border-b-2 border-r-2 border-[#C6A36A] sm:bottom-6 sm:right-6"
              />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {numberLabel && (
                      <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8E102B]/75">
                        {numberLabel}
                      </p>
                    )}
                    <h3 className="mt-1 font-display text-2xl font-medium text-[#410A17] sm:text-3xl">
                      {salutation ? salutation : title}
                    </h3>
                  </div>
                  <DelicateButterfly className="h-7 w-8 shrink-0 opacity-75" />
                </div>

                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-[#C6A36A]/65 via-[#8E102B]/25 to-transparent" />

                <div
                  className={`space-y-5 font-serif-letter leading-[1.78] text-[#350712] ${
                    size === 'large'
                      ? 'text-[21px] sm:text-[24px]'
                      : 'text-xl sm:text-2xl'
                  }`}
                >
                  {paragraphs.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.28 + idx * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={
                        boldParagraphIndex === idx
                          ? 'pt-2 font-semibold text-[#8E102B]'
                          : 'font-normal'
                      }
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#8E102B]/20 pt-5">
                  {signOff ? (
                    <span className="font-script text-2xl text-[#8E102B] sm:text-3xl">
                      {signOff}
                    </span>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={onToggle}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8E102B]/35 bg-[#FFF9F5]/80 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-[#6D0D22] transition-colors hover:bg-[#F7E0CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E102B] whitespace-nowrap"
                  >
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>Fold Letter</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
