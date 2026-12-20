import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { ARCHIVE_ITEMS, type JewelleryArchiveItem } from './data/archive';
import type { CollectionCategory } from './data/collections';
import { MEDIA_MANIFEST } from './data/manifest';
import { soundEngine } from './lib/sound';
import { prefersReducedMotion } from './lib/webgl';
import { OpeningIntro } from './components/OpeningIntro';
import { Navigation } from './components/Navigation';
import { HeroScene3D } from './components/HeroScene3D';
import { CinemaScrollReel } from './components/CinemaScrollReel';
import { PhilosophySection } from './components/PhilosophySection';
import { CollectionWorlds } from './components/CollectionWorlds';
import { MasterpiecesSection } from './components/MasterpiecesSection';
import { GemstoneUniverse } from './components/GemstoneUniverse';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ArchiveSection, type ArchiveFilterState } from './components/ArchiveSection';
import { ObjectDetailModal } from './components/ObjectDetailModal';
import { GrandFinale } from './components/GrandFinale';
import { MicroZoomProvider, useMicroZoom } from './components/MicroZoomLightbox';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FILTERS: ArchiveFilterState = {
  search: '',
  category: 'All',
  gemstone: 'All',
  type: 'All',
  sortBy: 'default',
};

const SECTION_IDS = [
  'exhibition',
  'reel',
  'philosophy',
  'collections',
  'masterpieces',
  'gemstones',
  'craftsmanship',
  'archive',
];

function ExhibitionShell() {
  const { openZoom } = useMicroZoom();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [introVisible, setIntroVisible] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('exhibition');
  const [filters, setFilters] = useState<ArchiveFilterState>(INITIAL_FILTERS);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);

  const selectedIndex = selectedObjectId
    ? ARCHIVE_ITEMS.findIndex((item) => item.id === selectedObjectId)
    : -1;
  const selectedObject: JewelleryArchiveItem | null =
    selectedIndex >= 0 ? ARCHIVE_ITEMS[selectedIndex] : null;

  // rAF-throttled scroll depth progress bar + guarded active chapter tracking
  useEffect(() => {
    let rafId = 0;
    let prevSection = 'exhibition';

    const update = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(Math.min(1, Math.max(0, ratio)));

      const probeY = window.scrollY + window.innerHeight * 0.32;
      let current = 'exhibition';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      if (current !== prevSection) {
        prevSection = current;
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // GSAP ScrollTrigger editorial reveal & image parallax choreography
  useEffect(() => {
    if (introVisible || prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.reveal-block');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 26, force3D: true },
          {
            opacity: 1,
            y: 0,
            force3D: true,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: block,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      const parallaxImgs = gsap.utils.toArray<HTMLElement>('.parallax-img');
      parallaxImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.03, force3D: true },
          {
            yPercent: 5,
            scale: 1.08,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement || img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });

      const floaters = gsap.utils.toArray<HTMLElement>('.cinema-float');
      floaters.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: idx % 2 === 0 ? 18 : -12, scale: 0.985, force3D: true },
          {
            y: idx % 2 === 0 ? -14 : 12,
            scale: 1.01,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });
    }, rootRef);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 360);

    return () => {
      window.removeEventListener('load', onLoad);
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [introVisible]);

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  const handleEnterExhibition = useCallback(() => {
    setIntroVisible(false);
    soundEngine.playTransition();
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    soundEngine.playTransition();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCollection = useCallback((category: CollectionCategory) => {
    soundEngine.playSelect();
    setFilters((prev) => ({ ...prev, category, search: '', gemstone: 'All', type: 'All' }));
    const el = document.getElementById('archive');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const handleFilterGemstone = useCallback((gemstoneName: string) => {
    soundEngine.playSelect();
    setFilters((prev) => ({
      ...prev,
      gemstone: gemstoneName,
      category: 'All',
      type: 'All',
      search: '',
    }));
    const el = document.getElementById('archive');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const handleClearFilters = useCallback(() => {
    soundEngine.playSelect();
    setFilters(INITIAL_FILTERS);
  }, []);

  const handleOpenObject = useCallback((item: JewelleryArchiveItem) => {
    soundEngine.playSelect();
    setSelectedObjectId(item.id);
  }, []);

  const handleOpenObjectId = useCallback((objectId: string) => {
    soundEngine.playSelect();
    setSelectedObjectId(objectId);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedObjectId(null);
  }, []);

  const handlePrevObject = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + ARCHIVE_ITEMS.length) % ARCHIVE_ITEMS.length;
    setSelectedObjectId(ARCHIVE_ITEMS[prevIdx].id);
    soundEngine.playSelect();
  }, [selectedIndex]);

  const handleNextObject = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % ARCHIVE_ITEMS.length;
    setSelectedObjectId(ARCHIVE_ITEMS[nextIdx].id);
    soundEngine.playSelect();
  }, [selectedIndex]);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0B0A09] text-[#F4EFE6]">
      {/* Scene 01 — Sculpted 3D Velvet Ring Box Opening & Music Trigger */}
      {introVisible && (
        <OpeningIntro
          onEnter={handleEnterExhibition}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      {/* Scene 02 — Persistent Navigation & Exhibition Utilities */}
      <Navigation
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigateSection={handleNavigateSection}
        onSelectCollection={handleSelectCollection}
      />

      <main>
        {/* Scene 02 Hero — Full-Bleed Animated Jewellery Photography + Live 3D Solitaire Ring */}
        <section
          id="exhibition"
          className="relative min-h-[100svh] bg-[#0B0A09] flex flex-col justify-between pt-16 overflow-hidden"
        >
          {/* Ambient Ken Burns photographic gallery backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={MEDIA_MANIFEST.diamondTennisBracelet.src}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-28 animate-ken-burns-alt"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/60 to-[#0B0A09]/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/65" />
            <div
              className="absolute inset-y-0 left-0 w-1/3 animate-light-beam"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(199,169,114,0.12), transparent)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center px-6 sm:px-10 lg:px-12 py-10 lg:py-8 gap-8">
            {/* Editorial Entrance Typography */}
            <div className="lg:col-span-5 flex flex-col items-start justify-center order-2 lg:order-1">
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#C7A972] mb-5">
                Chapter 01 · Exhibition Entrance
              </p>
              <h1 className="leading-[0.95] text-[#F4EFE6]">
                <span className="font-calligraphy calligraphy-gold font-normal block text-7xl sm:text-8xl lg:text-[7.2rem] tracking-[0.02em] py-1">
                  Aurelle
                </span>
                <span className="font-serif font-light block italic text-2xl sm:text-4xl lg:text-[2.7rem] text-[#C7A972] mt-1 tracking-[0.015em]">
                  The Art of Rarity
                </span>
              </h1>
              <p className="text-sm sm:text-[15px] leading-[1.8] text-[#C8C0B4] max-w-md mt-7">
                A visual exhibition pairing dramatic museum jewellery photography with real-time 3D
                crystal studies, macro craftsmanship, and one hundred curated conceptual creations.
              </p>

              {/* Quick photographic trio strip inside hero — click any image for 600% micro zoom */}
              <div className="grid grid-cols-3 gap-3 mt-7 w-full max-w-sm">
                {(
                  [
                    { key: 'heroRing', mask: 'flow-oval' },
                    { key: 'emeraldNecklace', mask: 'flow-arch' },
                    { key: 'aquamarinePendant', mask: 'flow-soft' },
                  ] as const
                ).map(({ key, mask }) => {
                  const thumb = MEDIA_MANIFEST[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        openZoom({
                          src: thumb.src,
                          alt: thumb.alt,
                          title: thumb.subject,
                          subtitle: thumb.caption,
                          actionLabel: 'Open Gallery Reel',
                          onAction: () => handleNavigateSection('reel'),
                        })
                      }
                      className={`group aspect-[4/3.6] overflow-hidden transition-transform duration-500 hover:scale-105 bg-[#141210] cursor-zoom-in ${mask}`}
                      style={{ boxShadow: '0 14px 28px -12px rgba(0,0,0,0.85)' }}
                      aria-label={`Micro zoom: ${thumb.subject}`}
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-112 transition-transform duration-500"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => handleNavigateSection('collections')}
                  className="px-8 py-3.5 rounded-full border border-[#C7A972]/80 bg-[#C7A972] text-[#0B0A09] text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#F4EFE6] hover:border-[#F4EFE6] transition-colors whitespace-nowrap"
                >
                  Explore Worlds
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('archive')}
                  className="text-[11px] tracking-[0.22em] uppercase text-[#F4EFE6] border-b border-[#F4EFE6]/35 pb-1 hover:text-[#C7A972] hover:border-[#C7A972] transition-colors whitespace-nowrap"
                >
                  Browse 100-Piece Archive
                </button>
              </div>
            </div>

            {/* Genuine Interactive Three.js 3D Solitaire Ring Sculpture */}
            <div className="lg:col-span-7 h-[380px] sm:h-[480px] lg:h-[680px] relative order-1 lg:order-2">
              <HeroScene3D />
              <div className="pointer-events-none absolute bottom-4 right-2 sm:right-4 text-right text-[10px] tracking-[0.2em] uppercase text-[#C8C0B4]">
                <span className="tabular-nums-mono">Drag or Touch to Spin</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Pinch or Double-Tap to Zoom</span>
              </div>
            </div>
          </div>

          {/* Minimal Scroll Indicator */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-12 pb-6 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#A8A095]">
            <button
              type="button"
              onClick={() => handleNavigateSection('reel')}
              className="inline-flex items-center gap-3 hover:text-[#F4EFE6] transition-colors"
            >
              <span className="w-px h-7 bg-[#C7A972] animate-aurelle-scroll" aria-hidden="true" />
              <span>Scroll to Pan</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline tabular-nums-mono">01 / 09</span>
          </div>
        </section>

        {/* Scene 02B — Pinned Cinema Panning Reel Across Signature Jewellery */}
        <CinemaScrollReel onSelectArchiveId={handleOpenObjectId} />

        {/* Scene 03 — Philosophy */}
        <PhilosophySection />

        {/* Scene 04 — Ten Collection Worlds */}
        <CollectionWorlds onSelectCollection={handleSelectCollection} />

        {/* Scene 05 — Masterpieces */}
        <MasterpiecesSection onOpenObjectId={handleOpenObjectId} />

        {/* Scene 06 — The Gemstone Universe (Interactive 3D) */}
        <GemstoneUniverse onFilterGemstone={handleFilterGemstone} />

        {/* Scene 07 — Craftsmanship */}
        <CraftsmanshipSection />

        {/* Scene 08 — The 100-Piece Archive */}
        <ArchiveSection
          filters={filters}
          onChangeFilters={setFilters}
          onClearFilters={handleClearFilters}
          onSelectObject={handleOpenObject}
        />
      </main>

      {/* Scene 09 — Grand Finale & Footer */}
      <GrandFinale onNavigateSection={handleNavigateSection} />

      {/* Museum Accession Detail View Modal (preserves archive filter state on close) */}
      <ObjectDetailModal
        item={selectedObject}
        onClose={handleCloseModal}
        onPrev={handlePrevObject}
        onNext={handleNextObject}
      />
    </div>
  );
}

export default function App() {
  return (
    <MicroZoomProvider>
      <ExhibitionShell />
    </MicroZoomProvider>
  );
}
