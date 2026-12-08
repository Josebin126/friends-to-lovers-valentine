import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { storyConfig } from '../config/storyConfig';
import { AmbientParticles } from './AmbientParticles';
import { RealisticHeartBalloon } from './RealisticHeartBalloon';
import { PolaroidPhoto } from './PolaroidPhoto';

interface ProposalSectionProps {
  onAcceptProposal: () => void;
}

export const ProposalSection: React.FC<ProposalSectionProps> = ({
  onAcceptProposal,
}) => {
  const [showMoreNote, setShowMoreNote] = useState(false);

  return (
    <section
      id="chapter-proposal"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Warm romantic burgundy vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(142, 16, 43, 0.32) 0%, rgba(65, 10, 23, 0.72) 55%, rgba(37, 6, 13, 0.96) 100%)',
        }}
      />

      <AmbientParticles density="rich" />

      {/* Realistic Red Heart Foil Balloons framing the proposal stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-gentle-bob absolute left-[3%] top-[12%] hidden opacity-85 lg:block"
          style={{ animationDelay: '0.4s' }}
        >
          <RealisticHeartBalloon size={98} stringLength={130} variant="ruby" highlightAngle={-15} />
        </div>
        <div
          className="animate-gentle-bob absolute right-[4%] top-[10%] opacity-85 sm:right-[7%]"
          style={{ animationDelay: '1.8s', animationDuration: '7.4s' }}
        >
          <RealisticHeartBalloon size={86} stringLength={115} variant="cherry" highlightAngle={18} />
        </div>
        <div
          className="animate-gentle-bob absolute left-[6%] bottom-[8%] hidden opacity-75 md:block"
          style={{ animationDelay: '2.5s', animationDuration: '8s' }}
        >
          <RealisticHeartBalloon size={72} stringLength={95} variant="crimson" highlightAngle={6} />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Prominent Valentine's Date */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-medium tracking-[0.34em] uppercase text-[#C6A36A]">
            {storyConfig.chapterFive.chapterLabel}
          </p>
          <p className="mt-4 font-display text-4xl font-semibold tracking-[0.14em] text-[#F2A6B5] sm:text-6xl">
            {storyConfig.valentineDate}
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-medium text-[#FFF9F5] sm:text-5xl">
            {storyConfig.chapterFive.heading}
          </h2>
        </motion.div>

        {/* Proposal Layout: Fairy-Lights Photograph + Parchment Scroll Proposal Letter */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Uploaded Fairy Lights Romantic Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[420px] lg:col-span-5"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.proposalNight}
              variant="editorial"
              aspectClass="aspect-[4/5]"
            />
          </motion.div>

          {/* Right: Parchment Proposal Card with Red Satin Ribbon & Wax Seal */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="parchment-paper relative overflow-hidden rounded-[6px] border border-[#C6A36A]/65 px-7 py-10 sm:px-12 sm:py-12">
              {/* Top satin ribbon accent inspired by Final Proposal moodboard */}
              <div className="satin-ribbon absolute inset-x-0 top-0 h-3" />

              {/* Inner fine double border */}
              <div className="pointer-events-none absolute inset-4 border border-[#8E102B]/25" />
              <div className="pointer-events-none absolute inset-5 border border-[#C6A36A]/45" />

              <div className="relative z-10 text-center">
                {/* Small crimson/gold wax seal crest */}
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F2D9A0] via-[#C6A36A] to-[#7D5C29] shadow-md">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#5E0C1D">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>

                <div className="space-y-4 font-serif-letter text-xl leading-relaxed text-[#350712] sm:text-2xl">
                  {storyConfig.chapterFive.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  <p className="pt-2 font-display text-2xl font-semibold leading-snug text-[#8E102B] sm:text-3xl">
                    {storyConfig.chapterFive.proposalQuestion}
                  </p>
                </div>

                {/* Proposal Action Buttons */}
                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <motion.button
                    type="button"
                    onClick={onAcceptProposal}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C6A36A]/70 bg-gradient-to-r from-[#8E102B] via-[#B51232] to-[#8E102B] px-9 py-3.5 text-base font-medium tracking-wide text-[#FFF9F5] shadow-[0_14px_34px_rgba(142,16,43,0.45)] transition-all hover:shadow-[0_18px_42px_rgba(181,18,50,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E102B] sm:w-auto whitespace-nowrap"
                  >
                    {storyConfig.chapterFive.yesButtonLabel}
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={() => setShowMoreNote((prev) => !prev)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#8E102B]/45 bg-[#FFF9F5] px-7 py-3.5 text-base font-medium text-[#5E0C1D] transition-colors hover:bg-[#FCE7D4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E102B] sm:w-auto whitespace-nowrap"
                  >
                    {storyConfig.chapterFive.moreButtonLabel}
                  </motion.button>
                </div>

                {/* Smooth Paper-Opening Animation for "Tell Me More" */}
                <AnimatePresence>
                  {showMoreNote && (
                    <motion.div
                      initial={{ opacity: 0, scaleY: 0.3, y: -12 }}
                      animate={{ opacity: 1, scaleY: 1, y: 0 }}
                      exit={{ opacity: 0, scaleY: 0.4, y: -8 }}
                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: 'top center' }}
                      className="mt-8 rounded-[4px] border border-[#C6A36A]/65 bg-[#FFF9F5]/85 p-6 text-left shadow-inner sm:p-8"
                    >
                      <h3 className="font-script text-3xl text-[#8E102B]">
                        {storyConfig.chapterFive.tellMeMoreNote.heading}
                      </h3>

                      <div className="mt-4 space-y-3.5 font-serif-letter text-lg leading-relaxed text-[#380814] sm:text-xl">
                        {storyConfig.chapterFive.tellMeMoreNote.paragraphs.map(
                          (line, i) => (
                            <p key={i}>{line}</p>
                          )
                        )}
                      </div>

                      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#8E102B]/20 pt-4 sm:flex-row sm:items-center">
                        <p className="font-script text-xl text-[#8E102B]">
                          {storyConfig.chapterFive.tellMeMoreNote.signature}
                        </p>
                        <button
                          type="button"
                          onClick={onAcceptProposal}
                          className="cursor-pointer rounded-full bg-[#B51232] px-5 py-2 text-xs font-medium tracking-wider uppercase text-[#FFF9F5] transition-colors hover:bg-[#8E102B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E102B] whitespace-nowrap"
                        >
                          Say Yes ❤️
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
