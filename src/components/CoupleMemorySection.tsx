import React from 'react';
import { motion } from 'motion/react';
import { storyConfig } from '../config/storyConfig';
import { PolaroidPhoto } from './PolaroidPhoto';

export const CoupleMemorySection: React.FC = () => {
  return (
    <section
      id="chapter-memories"
      className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Subtle section header */}
      <div className="mb-14 text-center">
        <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A36A]">
          {storyConfig.chapterTwo.chapterLabel}
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium text-[#FFF9F5] sm:text-5xl">
          {storyConfig.chapterTwo.heading}
        </h2>
      </div>

      {/* Editorial Scrapbook Spread: Large Cinematic Photo + Overlapping Polaroid + Cream Paper Card */}
      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Visual Collage Left/Top */}
        <div className="relative lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[540px]"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.favouriteMain}
              variant="editorial"
              aspectClass="aspect-[4/5]"
            />
          </motion.div>

          {/* Overlapping smaller Polaroid */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 4 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-auto -mt-14 w-[78%] max-w-[250px] sm:ml-auto sm:mr-2 sm:-mt-28 md:mr-4 lg:-right-4"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.favouritePolaroid}
              rotation={4}
              sway
              aspectClass="aspect-[4/5]"
            />
          </motion.div>
        </div>

        {/* Cream Parchment Story Card Right */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="parchment-paper relative rounded-[4px] border border-[#C6A36A]/50 p-7 sm:p-10">
            {/* Golden inner hairline border */}
            <div className="pointer-events-none absolute inset-3 border border-[#8E102B]/20" />
            <div className="pointer-events-none absolute inset-4 border border-[#C6A36A]/35" />

            <div className="relative z-10">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8E102B]">
                Favourite Memories
              </p>

              <div className="mt-6 space-y-5 font-serif-letter text-xl leading-relaxed text-[#380814] sm:text-[23px]">
                {storyConfig.chapterTwo.paragraphs.map((line, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.14 * index,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#8E102B]/15 pt-4">
                <span className="font-script text-2xl text-[#8E102B]">
                  Every little moment
                </span>
                <span className="text-xs tracking-[0.18em] uppercase text-[#7B4B55]">
                  Always you
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
