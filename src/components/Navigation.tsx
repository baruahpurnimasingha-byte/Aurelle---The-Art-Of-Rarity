import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Menu, X, ArrowUp } from 'lucide-react';
import { COLLECTION_WORLDS, type CollectionCategory } from '../data/collections';

interface NavigationProps {
  activeSection: string;
  scrollProgress: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectCollection: (category: CollectionCategory) => void;
}

const PRIMARY_LINKS = [
  { id: 'exhibition', label: 'Exhibition' },
  { id: 'collections', label: 'Collections' },
  { id: 'masterpieces', label: 'Masterpieces' },
  { id: 'gemstones', label: 'Gemstones' },
  { id: 'archive', label: 'Archive' },
];

const FULL_INDEX_LINKS = [
  { id: 'exhibition', index: '01', label: 'Exhibition' },
  { id: 'philosophy', index: '02', label: 'About & Philosophy' },
  { id: 'collections', index: '03', label: 'Collections' },
  { id: 'masterpieces', index: '04', label: 'Masterpieces' },
  { id: 'gemstones', index: '05', label: 'Gemstones' },
  { id: 'craftsmanship', index: '06', label: 'Craftsmanship' },
  { id: 'archive', index: '07', label: 'The Archive' },
];

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  scrollProgress,
  soundEnabled,
  onToggleSound,
  onNavigateSection,
  onSelectCollection,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleJump = (sectionId: string) => {
    setMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const handleCollectionJump = (category: CollectionCategory) => {
    setMenuOpen(false);
    onSelectCollection(category);
  };

  return (
    <>
      {/* Clean 3-zone top bar obeying the single-line header contract */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0B0A09]/92 border-b border-[#F4EFE6]/12'
            : 'bg-[#0B0A09]/60 border-b border-[#F4EFE6]/8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8 px-6 sm:px-10 lg:px-12 h-16">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#exhibition"
            onClick={(e) => {
              e.preventDefault();
              handleJump('exhibition');
            }}
            className="font-calligraphy calligraphy-gold text-[2.1rem] leading-none tracking-[0.02em] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity py-1"
          >
            Aurelle
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            className="hidden md:flex items-center gap-7 lg:gap-8 text-[12px] tracking-[0.16em] uppercase"
            aria-label="Primary navigation"
          >
            {PRIMARY_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleJump(link.id);
                  }}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#F4EFE6]' : 'text-[#A8A095] hover:text-[#F4EFE6]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px bg-[#C7A972] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary control (Menu opening full exhibition index + sound + all 10 worlds) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-[#F4EFE6] hover:text-[#C7A972] py-2 px-4 rounded-full border border-[#F4EFE6]/18 bg-[#F4EFE6]/4 hover:border-[#C7A972]/60 transition-colors whitespace-nowrap shrink-0"
            aria-label="Open exhibition menu"
            aria-expanded={menuOpen}
          >
            <span>Menu</span>
            <Menu className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Hairline scroll progress rail */}
        <div className="h-px w-full bg-[#F4EFE6]/6 relative overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 bg-[#C7A972] transition-transform duration-150 origin-left w-full"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Subtle corner utility controls: Sound toggle (muted by default) & Return to top */}
      <div className="fixed bottom-5 left-5 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141210]/92 border border-[#F4EFE6]/14 text-[11px] tracking-[0.14em] uppercase text-[#E8E2D8] hover:border-[#C7A972]/70 hover:text-[#C7A972] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] transition-colors whitespace-nowrap"
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute exhibition sound' : 'Unmute exhibition sound'}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#C7A972]" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
        </button>
      </div>

      {scrolled && (
        <div className="fixed bottom-5 right-5 z-30">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#141210]/92 border border-[#F4EFE6]/14 text-[#E8E2D8] hover:border-[#C7A972] hover:text-[#C7A972] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] transition-colors"
            aria-label="Return to top"
            title="Return to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Full-Screen Exhibition Index Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0A09] text-[#F4EFE6] flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition Index"
        >
          <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between px-6 sm:px-10 lg:px-12 h-16 border-b border-[#F4EFE6]/12 shrink-0">
            <span className="font-calligraphy calligraphy-gold text-[2.1rem] leading-none tracking-[0.02em]">
              Aurelle
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#F4EFE6] hover:text-[#C7A972] py-2 px-4 rounded-full border border-[#F4EFE6]/18 hover:border-[#C7A972]/60 transition-colors"
              aria-label="Close menu"
            >
              <span>Close</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 sm:px-10 lg:px-12 py-12 lg:py-16">
            {/* Chapters list */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#C7A972] mb-6">
                Exhibition Chapters
              </p>
              <nav className="flex flex-col divide-y divide-[#F4EFE6]/10" aria-label="Full exhibition navigation">
                {FULL_INDEX_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleJump(item.id);
                    }}
                    className="group flex items-baseline gap-6 py-4 hover:pl-3 transition-all duration-300"
                  >
                    <span className="tabular-nums-mono text-xs text-[#A8A095] group-hover:text-[#C7A972]">
                      {item.index}
                    </span>
                    <span className="font-serif text-3xl sm:text-5xl font-light text-[#F4EFE6] group-hover:text-[#C7A972] transition-colors">
                      {item.label}
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Direct collection world index + sound control */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#F4EFE6]/10 pt-10 lg:pt-0 lg:pl-12">
              <div>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#C7A972] mb-6">
                  Filter Archive by Collection
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {COLLECTION_WORLDS.map((world) => (
                    <button
                      key={world.id}
                      type="button"
                      onClick={() => handleCollectionJump(world.category)}
                      className="text-left group py-1.5 flex items-baseline gap-2.5 text-sm text-[#A8A095] hover:text-[#F4EFE6] transition-colors"
                    >
                      <span className="tabular-nums-mono text-[10px] text-[#C7A972]/80">
                        {world.index}
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {world.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-[#F4EFE6]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#F4EFE6]">Ambient Gallery Atmosphere</p>
                  <p className="text-xs text-[#A8A095] mt-0.5">
                    Procedural soundscape begins muted.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F4EFE6]/18 hover:border-[#C7A972] text-[11px] tracking-[0.18em] uppercase transition-colors whitespace-nowrap"
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#C7A972]" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{soundEnabled ? 'Mute Audio' : 'Enable Audio'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
