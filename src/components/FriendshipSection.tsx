import React from 'react';
import { motion } from 'motion/react';
import { storyConfig } from '../config/storyConfig';
import { PolaroidPhoto } from './PolaroidPhoto';
import { DelicateButterfly } from './AmbientParticles';

export const FriendshipSection: React.FC = () => {
  return (
    <section
      id="chapter-friendship"
      className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Hairline section divider */}
      <div className="mx-auto mb-16 flex max-w-md items-center gap-4">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A36A]/45" />
        <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A36A]">
          {storyConfig.chapterOne.chapterLabel}
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A36A]/45" />
      </div>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Two Polaroid Friendship Photographs */}
        <div className="relative flex flex-col items-center gap-8 sm:flex-row sm:justify-center lg:col-span-6 lg:justify-start">
          <motion.div
            initial={{ opacity: 0, y: 36, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[270px] sm:max-w-[255px]"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.friendshipOne}
              rotation={-3}
              sway
              aspectClass="aspect-[4/5]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 46, rotate: 6 }}
            whileInView={{ opacity: 1, y: 24, rotate: 3 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[270px] sm:mt-14 sm:-ml-6 sm:max-w-[255px]"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.friendshipTwo}
              rotation={3}
              sway
              aspectClass="aspect-[4/5]"
            />
          </motion.div>
        </div>

        {/* Right Column: Short Warm Friendship Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-6"
        >
          <DelicateButterfly className="mb-3 h-8 w-9 opacity-80" />

          <h2 className="font-display text-3xl font-medium leading-tight text-[#FFF9F5] sm:text-5xl">
            {storyConfig.chapterOne.heading}
          </h2>

          <div className="mt-8 space-y-5 font-serif-letter text-xl leading-relaxed text-[#FFF1E5]/90 sm:text-2xl">
            {storyConfig.chapterOne.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.75,
                  delay: 0.12 * idx,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-8 inline-block border-t border-[#C6A36A]/35 pt-4 font-script text-2xl text-[#F2A6B5] sm:text-3xl"
          >
            {storyConfig.chapterOne.handwrittenCaption}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
