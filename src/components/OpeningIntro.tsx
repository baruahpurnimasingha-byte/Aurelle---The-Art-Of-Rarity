import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { MEDIA_MANIFEST, OPENING_SLIDESHOW_KEYS } from '../data/manifest';
import { soundEngine } from '../lib/sound';
import { prefersReducedMotion } from '../lib/webgl';
import { RingBoxIntro3D, type BoxPhase } from './RingBoxIntro3D';

interface OpeningIntroProps {
  onEnter: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const SLIDE_DURATION_MS = 5200;

export const OpeningIntro: React.FC<OpeningIntroProps> = ({
  onEnter,
  soundEnabled,
  onToggleSound,
}) => {
  const [exiting, setExiting] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [replayToken, setReplayToken] = useState(0);
  const [boxPhase, setBoxPhase] = useState<BoxPhase>(
    prefersReducedMotion() ? 'illuminated' : 'idle'
  );
  const touchStartYRef = useRef<number | null>(null);
  const pinchDistRef = useRef<number>(0);
  const completedRef = useRef(false);

  // Subtle ambient background photo montage cycling softly behind the 3D ring box
  useEffect(() => {
    if (prefersReducedMotion() || exiting) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % OPENING_SLIDESHOW_KEYS.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [exiting]);

  const finishTransition = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onEnter();
  }, [onEnter]);

  const triggerZoomEnter = useCallback(() => {
    if (exiting || completedRef.current) return;
    soundEngine.playZoomIn();
    setExiting(true);
    // Safety timer aligned with ~1.25s zoom-through-diamond portal duration
    window.setTimeout(finishTransition, prefersReducedMotion() ? 450 : 1380);
  }, [exiting, finishTransition]);

  const handleBoxClick = useCallback(() => {
    if (soundEnabled) {
      soundEngine.playBoxReveal();
    }
  }, [soundEnabled]);

  const handleReplay = () => {
    if (exiting) return;
    setReplayToken((n) => n + 1);
  };

  // Scroll wheel or touch swipe-up / pinch-zoom once the illuminated ring has formed
  const handleWheel = (e: React.WheelEvent) => {
    if (exiting) return;
    if (boxPhase === 'illuminated' && (e.deltaY > 18 || e.ctrlKey)) {
      triggerZoomEnter();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartYRef.current = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistRef.current = Math.hypot(dx, dy);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (exiting || boxPhase !== 'illuminated') return;
    if (e.touches.length === 2 && pinchDistRef.current > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (dist > pinchDistRef.current * 1.18) {
        triggerZoomEnter();
      }
    } else if (e.touches.length === 1 && touchStartYRef.current !== null) {
      const deltaY = touchStartYRef.current - e.touches[0].clientY;
      if (deltaY > 65) {
        triggerZoomEnter();
      }
    }
  };

  const handleTouchEnd = () => {
    touchStartYRef.current = null;
    pinchDistRef.current = 0;
  };

  const activeKey = OPENING_SLIDESHOW_KEYS[slideIdx];
  const activeAsset = MEDIA_MANIFEST[activeKey];
  const isIlluminated = boxPhase === 'illuminated';
  const isAnimating = boxPhase === 'opening' || boxPhase === 'coalescing';

  return (
    <div
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`fixed inset-0 z-50 bg-[#0B0A09] text-[#F4EFE6] flex flex-col justify-between overflow-hidden transition-all duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 scale-[1.16] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Aurelle — The Art of Rarity Opening Introduction"
    >
      {/* Subtle darkened animated jewellery gallery backdrop */}
      <div className="absolute inset-0 overflow-hidden bg-[#0B0A09]" aria-hidden="true">
        {OPENING_SLIDESHOW_KEYS.map((key, idx) => {
          const asset = MEDIA_MANIFEST[key];
          const isActive = idx === slideIdx;
          return (
            <div
              key={key}
              className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                isActive ? 'opacity-26 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={asset.src}
                alt=""
                referrerPolicy="no-referrer"
                decoding="async"
                className={`w-full h-full object-cover object-center ${
                  idx % 2 === 0 ? 'animate-ken-burns' : 'animate-ken-burns-alt'
                }`}
              />
            </div>
          );
        })}

        {/* Warm overhead gallery spotlight beam centering on the illuminated velvet ring box */}
        <div
          className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-1000"
          style={{
            background: exiting
              ? 'radial-gradient(ellipse 92% 92% at 50% 45%, rgba(255,235,190,0.52), rgba(11,10,9,0.22) 70%, rgba(11,10,9,0.86) 100%)'
              : isIlluminated
              ? 'radial-gradient(ellipse 52% 56% at 50% 42%, rgba(240,210,145,0.28), rgba(11,10,9,0.48) 58%, rgba(11,10,9,0.95) 100%)'
              : isAnimating
              ? 'radial-gradient(ellipse 46% 50% at 50% 44%, rgba(235,204,142,0.2), rgba(11,10,9,0.55) 56%, rgba(11,10,9,0.96) 100%)'
              : 'radial-gradient(ellipse 40% 44% at 50% 44%, rgba(235,204,142,0.16), rgba(11,10,9,0.62) 55%, rgba(11,10,9,0.97) 100%)',
          }}
        />
      </div>

      {/* Top minimal chrome */}
      <div
        className={`relative z-30 flex items-center justify-between px-6 sm:px-10 lg:px-14 pt-6 sm:pt-7 shrink-0 transition-opacity duration-500 ${
          exiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#F4EFE6]/90">
          <span className="font-calligraphy calligraphy-gold text-3xl sm:text-[2.15rem] leading-none normal-case tracking-[0.02em] py-1">
            Aurelle
          </span>
          <span className="hidden sm:inline text-[#C7A972]" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-[#E8E2D8]/75">The Art of Rarity</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onToggleSound}
            className={`inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors py-2 px-3.5 rounded-full ${
              soundEnabled
                ? 'text-[#C7A972] bg-[#C7A972]/15'
                : 'text-[#E8E2D8]/85 hover:text-[#C7A972] bg-[#F4EFE6]/8 hover:bg-[#F4EFE6]/12'
            }`}
            aria-label={soundEnabled ? 'Mute background music' : 'Play background music'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Music On' : 'Play Music'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#C8C0B4] hover:text-[#C7A972] bg-[#F4EFE6]/6 hover:bg-[#F4EFE6]/12 rounded-full transition-colors py-2 px-3.5"
            aria-label="Replay ring box opening animation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <button
            type="button"
            onClick={triggerZoomEnter}
            className="text-[11px] tracking-[0.2em] uppercase text-[#E8E2D8] hover:text-[#C7A972] transition-colors py-2 px-3.5 rounded-full hover:bg-[#F4EFE6]/8"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Center Stage: Interactive Velvet Box → Liquid Water-Energy Ring Formation → Diamond Zoom Portal */}
      <div className="relative z-30 flex-1 w-full max-w-[1200px] mx-auto min-h-[280px] sm:min-h-[380px]">
        <RingBoxIntro3D
          replayToken={replayToken}
          zoomingOut={exiting}
          onPhaseChange={setBoxPhase}
          onBoxClick={handleBoxClick}
          onRingClick={triggerZoomEnter}
          onZoomComplete={finishTransition}
        />

        {/* Quiet stage phase hint */}
        <p
          className={`pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#0B0A09]/45 text-[10px] tracking-[0.24em] uppercase text-[#C7A972]/95 whitespace-nowrap transition-opacity duration-500 ${
            exiting ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {boxPhase === 'idle' && 'Click the velvet case to open'}
          {boxPhase === 'opening' && 'Opening velvet case...'}
          {boxPhase === 'coalescing' && 'Elements uniting in light...'}
          {boxPhase === 'illuminated' && 'Click the ring to enter'}
        </p>
      </div>

      {/* Bottom Editorial Title Lockup & Enter CTA */}
      <div
        className={`relative z-30 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8 flex flex-col items-center text-center shrink-0 transition-all duration-500 ${
          exiting ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <h1
          className={`font-calligraphy calligraphy-gold animate-ink-write font-normal text-6xl sm:text-8xl lg:text-[6.8rem] leading-[1.06] tracking-[0.02em] px-4 transition-opacity duration-1000 ${
            boxPhase === 'idle' ? 'opacity-85' : 'opacity-100'
          }`}
        >
          Aurelle
        </h1>

        <p
          className={`font-serif italic text-base sm:text-xl text-[#E8E2D8]/88 font-light max-w-xl mt-1 transition-all duration-1000 delay-150 ${
            isIlluminated ? 'opacity-100 translate-y-0' : isAnimating ? 'opacity-80 translate-y-0.5' : 'opacity-60 translate-y-1'
          }`}
        >
          “Some creations are not made to be owned. They are made to be remembered.”
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={triggerZoomEnter}
            className="group relative inline-flex items-center gap-3 px-9 py-3.5 rounded-full border border-[#C7A972]/80 bg-[#0B0A09]/70 text-[#F4EFE6] text-xs tracking-[0.24em] uppercase hover:bg-[#C7A972] hover:text-[#0B0A09] transition-colors duration-300 overflow-hidden sheen-sweep whitespace-nowrap"
          >
            <span>Enter Exhibition</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Minimal montage indicator */}
        <div className="w-full mt-5 pt-3 border-t border-[#F4EFE6]/8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] tracking-[0.18em] uppercase text-[#A8A095]/85">
          <span className="truncate max-w-xs sm:max-w-md">{activeAsset.subject}</span>
          <div className="flex items-center gap-1.5">
            {OPENING_SLIDESHOW_KEYS.map((key, idx) => (
              <button
                key={key}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === slideIdx ? 'w-7 bg-[#C7A972]' : 'w-2.5 bg-[#F4EFE6]/25 hover:bg-[#F4EFE6]/55'
                }`}
                aria-label={`Select backdrop scene ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
