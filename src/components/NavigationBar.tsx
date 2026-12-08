import React from 'react';
import { storyConfig } from '../config/storyConfig';

export const NavigationBar: React.FC = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-[#C6A36A]/20 bg-[#25060D]/78 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#opening"
          className="font-display text-base font-medium tracking-wide text-[#FFF9F5] transition-colors hover:text-[#F2A6B5] whitespace-nowrap shrink-0 sm:text-lg"
        >
          {storyConfig.brandTitle}
        </a>

        {/* Zone 2: Minimal Text Navigation Links */}
        <nav
          aria-label="Story chapters"
          className="hidden items-center gap-6 md:flex"
        >
          {storyConfig.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium tracking-[0.14em] uppercase text-[#FFF1E5]/78 underline-offset-4 transition-colors hover:text-[#FFF9F5] hover:underline whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Anchor */}
        <div className="flex items-center shrink-0">
          <a
            href="#chapter-proposal"
            className="text-xs font-medium tracking-[0.16em] uppercase text-[#C6A36A] transition-colors hover:text-[#FFF9F5] whitespace-nowrap shrink-0"
          >
            {storyConfig.valentineDate}
          </a>
        </div>
      </div>
    </header>
  );
};
