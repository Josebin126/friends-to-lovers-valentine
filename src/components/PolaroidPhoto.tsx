import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import type { StoryPhoto } from '../config/storyConfig';

interface PolaroidPhotoProps {
  photo: StoryPhoto;
  rotation?: number;
  sway?: boolean;
  variant?: 'polaroid' | 'editorial';
  className?: string;
  aspectClass?: string;
}

/**
 * Renders an authentic uploaded photograph either inside a tactile cream Polaroid frame
 * or a refined editorial parchment/gold-bordered frame. Supports gentle mobile touch tilt
 * and includes a styled fallback container if an image fails to load.
 */
export const PolaroidPhoto: React.FC<PolaroidPhotoProps> = ({
  photo,
  rotation = 0,
  sway = true,
  variant = 'polaroid',
  className = '',
  aspectClass = 'aspect-[4/5]',
}) => {
  const [hasError, setHasError] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 5, y: nx * 5 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  if (variant === 'editorial') {
    return (
      <figure
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onTouchStart={() => setTilt({ x: -2, y: 2 })}
        onTouchEnd={resetTilt}
        className={`group relative overflow-hidden rounded-sm border border-[#C6A36A]/35 bg-[#340813] p-2.5 sm:p-3 shadow-[0_24px_55px_-12px_rgba(10,2,4,0.85)] transition-transform duration-300 ease-out ${className}`}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className={`relative w-full overflow-hidden bg-[#1D0409] ${aspectClass}`}>
          {!hasError ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#410A17] to-[#25060D] p-6 text-center">
              <Heart className="h-6 w-6 text-[#C6A36A]" />
              <p className="font-serif-letter text-sm text-[#FFF1E5]/85">{photo.caption}</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190308]/55 via-transparent to-transparent opacity-80" />
        </div>
        <figcaption className="mt-3 flex items-center justify-between gap-3 px-1">
          <span className="font-script text-xl text-[#FFF1E5] sm:text-2xl">
            {photo.caption}
          </span>
          <span className="shrink-0 text-[11px] tracking-[0.16em] uppercase text-[#C6A36A]">
            {photo.dateTag}
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onTouchStart={() => setTilt({ x: -3, y: 3 })}
      onTouchEnd={resetTilt}
      className={`polaroid-frame group relative rounded-[3px] p-3 pb-5 sm:p-3.5 sm:pb-6 transition-transform duration-300 ease-out ${
        sway ? 'animate-polaroid-sway' : ''
      } ${className}`}
      style={
        {
          '--base-rot': `${rotation}deg`,
          transform:
            tilt.x !== 0 || tilt.y !== 0
              ? `perspective(900px) rotate(${rotation}deg) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)`
              : `rotate(${rotation}deg)`,
        } as React.CSSProperties
      }
    >
      {/* Subtle vintage tape corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 bg-[#F5E0C8]/75 shadow-sm backdrop-blur-[1px]"
      />

      <div className={`relative w-full overflow-hidden bg-[#2A070F] ${aspectClass}`}>
        {!hasError ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#410A17] to-[#25060D] p-6 text-center">
            <Heart className="h-6 w-6 text-[#C6A36A]" />
            <p className="font-serif-letter text-sm text-[#FFF1E5]/85">{photo.caption}</p>
          </div>
        )}
      </div>

      <figcaption className="mt-3.5 flex items-baseline justify-between gap-2 px-1">
        <span className="font-script text-xl leading-tight text-[#410A17] sm:text-2xl">
          {photo.caption}
        </span>
        <span className="shrink-0 font-serif-letter text-xs italic text-[#7B4B55]">
          {photo.dateTag}
        </span>
      </figcaption>
    </figure>
  );
};
