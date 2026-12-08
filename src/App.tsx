/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { NavigationBar } from './components/NavigationBar';
import { OpeningSection } from './components/OpeningSection';
import { FriendshipSection } from './components/FriendshipSection';
import { CoupleMemorySection } from './components/CoupleMemorySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { UnsentLettersSection } from './components/UnsentLettersSection';
import { ProposalSection } from './components/ProposalSection';
import { HeartBalloonCelebration } from './components/HeartBalloonCelebration';
import { HeartCursor } from './components/HeartCursor';
import { MusicPlayer } from './components/MusicPlayer';
import { storyConfig } from './config/storyConfig';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [musicStartSignal, setMusicStartSignal] = useState(0);

  const handleOpenSurprise = () => {
    setIsEnvelopeOpen(true);
    setMusicStartSignal((prev) => prev + 1);
  };

  const handleAcceptProposal = () => {
    setMusicStartSignal((prev) => prev + 1);
    setIsCelebrating(true);
  };

  return (
    <div className="velvet-bg relative min-h-screen w-full overflow-x-hidden text-[#FFF9F5]">
      <HeartCursor />

      {/* Subtle full-canvas burgundy velvet grain */}
      <div
        aria-hidden="true"
        className="velvet-grain pointer-events-none fixed inset-0 z-0"
      />

      <NavigationBar />

      <main className="relative z-10">
        <OpeningSection
          isEnvelopeOpen={isEnvelopeOpen}
          onOpenSurprise={handleOpenSurprise}
        />

        <FriendshipSection />

        <CoupleMemorySection />

        <LoveLetterSection />

        <UnsentLettersSection />

        <ProposalSection onAcceptProposal={handleAcceptProposal} />
      </main>

      <footer className="relative z-10 border-t border-[#C6A36A]/15 py-10 text-center">
        <p className="font-script text-2xl text-[#F2A6B5]">
          {storyConfig.brandTitle}
        </p>
        <p className="mt-1.5 text-xs tracking-[0.2em] uppercase text-[#FFF1E5]/55">
          {storyConfig.valentineDate} · {storyConfig.senderName}
        </p>
      </footer>

      <AnimatePresence>
        {isCelebrating && (
          <HeartBalloonCelebration onClose={() => setIsCelebrating(false)} />
        )}
      </AnimatePresence>

      <MusicPlayer externalStartSignal={musicStartSignal} />
    </div>
  );
}
