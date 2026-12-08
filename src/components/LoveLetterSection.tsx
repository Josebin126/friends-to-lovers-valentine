import React, { useState } from 'react';
import { motion } from 'motion/react';
import { storyConfig } from '../config/storyConfig';
import { PolaroidPhoto } from './PolaroidPhoto';
import { InteractiveEnvelopeLetter } from './InteractiveEnvelopeLetter';

/**
 * Chapter Three: "More Than Just Friends"
 * The main love letter remains sealed inside a vintage envelope by default
 * and unfolds smoothly only when the visitor clicks it.
 */
export const LoveLetterSection: React.FC = () => {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <section
      id="chapter-letter"
      className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-36"
    >
      {/* Decorative hairline divider */}
      <div className="mx-auto mb-12 flex max-w-md items-center gap-4">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A36A]/50" />
        <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A36A]">
          {storyConfig.chapterThree.chapterLabel}
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A36A]/50" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 text-center"
      >
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium text-[#FFF9F5] sm:text-5xl">
          {storyConfig.chapterThree.heading}
        </h2>
        <p className="mt-3 font-serif-letter text-lg italic text-[#F2A6B5]/90 sm:text-xl">
          Tap the wax-sealed envelope to unseal and read my heart.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column Photos: Holding Hands & Sunset Silhouette */}
        <div className="order-2 flex flex-col gap-8 sm:flex-row lg:order-1 lg:col-span-4 lg:flex-col">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[300px]"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.loveHands}
              rotation={-2.5}
              sway
              aspectClass="aspect-[4/5]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[310px] lg:mt-4"
          >
            <PolaroidPhoto
              photo={storyConfig.photos.loveSilhouette}
              variant="editorial"
              aspectClass="aspect-[4/5]"
            />
          </motion.div>
        </div>

        {/* Center/Right Column: Sealed Vintage Envelope -> Unfolding Love Letter on Click */}
        <div className="order-1 lg:order-2 lg:col-span-8">
          <InteractiveEnvelopeLetter
            isOpen={isLetterOpen}
            onToggle={() => setIsLetterOpen((prev) => !prev)}
            numberLabel="Main Love Letter"
            title={storyConfig.chapterThree.heading}
            subtitle={storyConfig.chapterThree.letterSalutation}
            salutation={storyConfig.chapterThree.letterSalutation}
            paragraphs={storyConfig.chapterThree.paragraphs}
            boldParagraphIndex={storyConfig.chapterThree.finalBoldIndex}
            signOff={storyConfig.senderName}
            variant="cream"
            size="large"
          />
        </div>
      </div>
    </section>
  );
};
