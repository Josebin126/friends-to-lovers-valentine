import React, { useState } from 'react';
import { motion } from 'motion/react';
import { storyConfig } from '../config/storyConfig';
import { InteractiveEnvelopeLetter } from './InteractiveEnvelopeLetter';

/**
 * Chapter Four: "Things I Never Said..."
 * Displays three sealed vintage burgundy envelopes by default.
 * Clicking any specific envelope opens only that letter independently with a
 * smooth parchment unfolding and fade-in reveal.
 */
export const UnsentLettersSection: React.FC = () => {
  const [openLetters, setOpenLetters] = useState<Record<string, boolean>>({});

  const toggleLetter = (id: string) => {
    setOpenLetters((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="chapter-unsent"
      className="relative mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C6A36A]">
          {storyConfig.chapterFour.chapterLabel}
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium text-[#FFF9F5] sm:text-5xl">
          {storyConfig.chapterFour.heading}
        </h2>
        <p className="mt-3 font-serif-letter text-lg italic text-[#F2A6B5]/90 sm:text-xl">
          Each envelope holds something I kept quiet—open them one by one.
        </p>
      </motion.div>

      <div className="space-y-12 sm:space-y-16">
        {storyConfig.chapterFour.letters.map((letter) => (
          <div key={letter.id} className="mx-auto max-w-2xl">
            <InteractiveEnvelopeLetter
              isOpen={Boolean(openLetters[letter.id])}
              onToggle={() => toggleLetter(letter.id)}
              numberLabel={letter.numberLabel}
              title={letter.title}
              subtitle="Sealed with a golden heart"
              paragraphs={[`“${letter.text}”`]}
              signOff={`— ${letter.signOff}`}
              variant="burgundy"
              size="standard"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
