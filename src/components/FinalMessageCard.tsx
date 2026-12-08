import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { storyConfig } from '../config/storyConfig';

interface FinalMessageCardProps {
  onBackToStory: () => void;
}

export const FinalMessageCard: React.FC<FinalMessageCardProps> = ({
  onBackToStory,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.05, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 mx-auto w-full max-w-xl"
    >
      <div className="relative overflow-hidden rounded-[8px] border-2 border-[#C6A36A] bg-gradient-to-b from-[#3A0814]/95 via-[#25060D]/95 to-[#1B0308]/98 px-7 py-11 text-center shadow-[0_34px_90px_rgba(12,0,4,0.85),0_0_55px_rgba(198,163,106,0.2)] backdrop-blur-md sm:px-12 sm:py-14">
        {/* Red Satin Ribbon across top */}
        <div className="satin-ribbon absolute inset-x-0 top-6 h-4" />

        {/* Central golden wax seal resting over the satin ribbon */}
        <div className="relative z-10 mx-auto -mt-3 mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#F5DFA9]/70 bg-gradient-to-br from-[#F2D9A0] via-[#C6A36A] to-[#7B5A28] shadow-[0_8px_20px_rgba(0,0,0,0.65)]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#410A17">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Inner golden hairline framing */}
        <div className="pointer-events-none absolute inset-3.5 rounded-[4px] border border-[#C6A36A]/40" />

        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A36A]">
          {storyConfig.celebration.dateStamp}
        </p>

        <h2 className="mt-3 font-display text-3xl font-medium text-[#FFF9F5] sm:text-4xl">
          {storyConfig.celebration.title}
        </h2>

        <div className="mx-auto my-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C6A36A]/75 to-transparent" />

        <div className="space-y-4 font-script text-2xl leading-relaxed text-[#FFF1E5] sm:text-[30px]">
          {storyConfig.celebration.messageLines.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        <p className="mt-7 font-serif-letter text-lg italic text-[#F2A6B5]">
          {storyConfig.senderName} &amp; {storyConfig.recipientName}
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onBackToStory}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#C6A36A]/45 bg-[#410A17]/80 px-6 py-2 text-xs font-medium tracking-wider uppercase text-[#FFF1E5]/90 transition-colors hover:bg-[#5E0E21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A] whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Read Our Story Again</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
