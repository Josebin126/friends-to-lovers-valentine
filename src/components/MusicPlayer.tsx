import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { storyConfig } from '../config/storyConfig';

interface MusicPlayerProps {
  externalStartSignal: number;
}

// Gentle romantic waltz chord progression in F major (frequencies in Hz)
const WALTZ_PROGRESSION = [
  // Fmaj7: F3, A3, C4, E4, A4
  [174.61, 220.0, 261.63, 329.63, 440.0],
  // Dm7: D3, A3, C4, F4, A4
  [146.83, 220.0, 261.63, 349.23, 440.0],
  // Bbmaj7: Bb2, F3, A3, D4, F4
  [116.54, 174.61, 220.0, 293.66, 349.23],
  // C9sus4 -> C7: C3, G3, Bb3, D4, E4
  [130.81, 196.0, 233.08, 293.66, 329.63],
];

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  externalStartSignal,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [customUrl, setCustomUrl] = useState<string>(storyConfig.music.musicFile);
  const [customTitle, setCustomTitle] = useState<string>(storyConfig.music.trackTitle);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Web Audio API refs for built-in gentle acoustic piano waltz fallback
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const schedulerRef = useRef<number | null>(null);
  const progressTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef(0);

  const effectiveVolume = isMuted ? 0 : volume;

  const stopSynth = useCallback(() => {
    if (schedulerRef.current !== null) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }
    if (progressTimerRef.current !== null) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
    }
  }, []);

  const playWarmNote = useCallback(
    (freq: number, delaySec: number, durationSec: number, gainPeak: number) => {
      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delaySec);

      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(freq * 2, ctx.currentTime + delaySec);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, ctx.currentTime + delaySec);

      const start = ctx.currentTime + delaySec;
      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.18, start);

      osc.connect(filter);
      harmonic.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(master);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + durationSec + 0.08);
      harmonic.stop(start + durationSec + 0.08);
    },
    []
  );

  const startSynth = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctxRef.current = new AudioCtx();
      masterGainRef.current = ctxRef.current.createGain();
      masterGainRef.current.gain.setValueAtTime(0.0001, ctxRef.current.currentTime);
      masterGainRef.current.connect(ctxRef.current.destination);
    }

    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (masterGainRef.current) {
      const now = ctx.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(effectiveVolume * 0.45, now, 0.55);
    }

    const playBar = () => {
      const chord =
        WALTZ_PROGRESSION[stepIndexRef.current % WALTZ_PROGRESSION.length];
      stepIndexRef.current += 1;

      // Arpeggiated gentle waltz 3/4 feel
      playWarmNote(chord[0], 0, 2.3, 0.24);
      playWarmNote(chord[1], 0.35, 1.8, 0.16);
      playWarmNote(chord[2], 0.72, 1.6, 0.15);
      playWarmNote(chord[3], 1.12, 1.5, 0.14);
      playWarmNote(chord[4], 1.52, 1.8, 0.17);
      playWarmNote(chord[2], 1.96, 1.1, 0.12);
    };

    playBar();
    if (schedulerRef.current !== null) window.clearInterval(schedulerRef.current);
    schedulerRef.current = window.setInterval(playBar, 2400);

    if (progressTimerRef.current !== null)
      window.clearInterval(progressTimerRef.current);
    progressTimerRef.current = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : +(prev + 0.85).toFixed(2)));
    }, 300);
  }, [effectiveVolume, playWarmNote]);

  // Smooth volume sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = effectiveVolume;
    }
    if (masterGainRef.current && ctxRef.current && isPlaying && !customUrl) {
      masterGainRef.current.gain.setTargetAtTime(
        effectiveVolume * 0.45,
        ctxRef.current.currentTime,
        0.18
      );
    }
  }, [effectiveVolume, isPlaying, customUrl]);

  const startPlayback = useCallback(() => {
    if (customUrl && audioRef.current) {
      audioRef.current.volume = 0;
      void audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          // Smooth fade-in
          let v = 0;
          const fade = window.setInterval(() => {
            v += 0.06;
            if (audioRef.current) {
              audioRef.current.volume = Math.min(effectiveVolume, v);
            }
            if (v >= effectiveVolume) window.clearInterval(fade);
          }, 60);
        })
        .catch(() => {
          // Fallback to synth if audio element fails
          startSynth();
          setIsPlaying(true);
        });
    } else {
      startSynth();
      setIsPlaying(true);
    }
  }, [customUrl, effectiveVolume, startSynth]);

  const pausePlayback = useCallback(() => {
    if (customUrl && audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [customUrl, stopSynth]);

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  // Start softly when user clicks "Open My Surprise"
  useEffect(() => {
    if (externalStartSignal > 0 && !isPlaying) {
      startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalStartSignal]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        void ctxRef.current.close();
      }
    };
  }, [stopSynth]);

  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgress(val);
    if (customUrl && audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
    }
  };

  const handleCustomFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopSynth();
    const url = URL.createObjectURL(file);
    setCustomUrl(url);
    setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
    setProgress(0);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load();
        audioRef.current.volume = effectiveVolume;
        void audioRef.current.play().then(() => setIsPlaying(true));
      }
    }, 60);
  };

  return (
    <aside
      aria-label="Romantic background music player"
      className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-2rem)]"
    >
      {customUrl && (
        <audio
          ref={audioRef}
          src={customUrl}
          loop
          onTimeUpdate={handleAudioTimeUpdate}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleCustomFile}
        className="hidden"
        aria-label="Choose personal romantic song file"
      />

      {isMinimized ? (
        <div className="flex items-center gap-2.5 rounded-full border border-[#C6A36A]/45 bg-[#25060D]/88 px-3 py-2 shadow-[0_12px_32px_rgba(10,1,4,0.75)] backdrop-blur-md">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play romantic music'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#B51232] text-[#FFF9F5] transition-colors hover:bg-[#8E102B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5" />
            )}
          </button>

          {/* Animated Equalizer */}
          <div className="flex h-4 items-end gap-[2px]" aria-hidden="true">
            {[0.65, 0.9, 0.55, 0.8].map((dur, idx) => (
              <span
                key={idx}
                className={`w-[2.5px] rounded-full bg-[#C6A36A] ${
                  isPlaying ? 'animate-equalizer h-4' : 'h-1.5 opacity-55'
                }`}
                style={{ '--eq-dur': `${dur}s` } as React.CSSProperties}
              />
            ))}
          </div>

          <span className="max-w-[125px] truncate text-xs font-medium text-[#FFF1E5] sm:max-w-[155px]">
            {customTitle}
          </span>

          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            aria-label="Expand music player"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#C6A36A] transition-colors hover:bg-[#410A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A]"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="w-[300px] rounded-xl border border-[#C6A36A]/45 bg-[#25060D]/92 p-4 shadow-[0_20px_50px_rgba(10,1,4,0.88)] backdrop-blur-lg sm:w-[320px]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C6A36A]/40 bg-[#410A17] text-[#C6A36A]">
                <Music className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#FFF9F5]">
                  {customTitle}
                </p>
                <p className="truncate text-[11px] text-[#FFF1E5]/65">
                  {customUrl
                    ? 'Personal Song'
                    : storyConfig.music.artistSubtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              aria-label="Minimize music player"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#C6A36A] transition-colors hover:bg-[#410A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A]"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progress}
              onChange={handleSeek}
              aria-label="Track progress"
              className="h-1.5 w-full cursor-pointer accent-[#B51232]"
            />
          </div>

          {/* Controls Row */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#8E102B] to-[#B51232] text-[#FFF9F5] shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" />
                )}
              </button>

              {/* Animated Equalizer */}
              <div className="flex h-4 items-end gap-[2px]" aria-hidden="true">
                {[0.58, 0.85, 0.5, 0.78, 0.64].map((dur, idx) => (
                  <span
                    key={idx}
                    className={`w-[2.5px] rounded-full bg-[#F2A6B5] ${
                      isPlaying ? 'animate-equalizer h-4' : 'h-1.5 opacity-45'
                    }`}
                    style={{ '--eq-dur': `${dur}s` } as React.CSSProperties}
                  />
                ))}
              </div>
            </div>

            {/* Volume + Optional Own Song Upload */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="cursor-pointer p-1 text-[#FFF1E5]/80 hover:text-[#FFF9F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value));
                  setIsMuted(false);
                }}
                aria-label="Volume"
                className="h-1 w-16 cursor-pointer accent-[#C6A36A]"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Load your own MP3 or audio file"
                aria-label="Load your own audio file"
                className="cursor-pointer rounded-md border border-[#C6A36A]/35 p-1.5 text-[#C6A36A] transition-colors hover:bg-[#410A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36A]"
              >
                <Upload className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
