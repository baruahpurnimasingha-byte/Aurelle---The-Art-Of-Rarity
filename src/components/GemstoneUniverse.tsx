import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GEMSTONES } from '../data/gemstones';
import { MEDIA_MANIFEST } from '../data/manifest';
import { GemstoneViewer3D } from './GemstoneViewer3D';
import { useMicroZoom } from './MicroZoomLightbox';

interface GemstoneUniverseProps {
  onFilterGemstone: (gemstoneName: string) => void;
}

export const GemstoneUniverse: React.FC<GemstoneUniverseProps> = ({ onFilterGemstone }) => {
  const { openZoom } = useMicroZoom();
  const [selectedId, setSelectedId] = useState(GEMSTONES[0].id);
  const [viewMode, setViewMode] = useState<'3d' | 'macro'>('3d');
  const activeGem = GEMSTONES.find((g) => g.id === selectedId) ?? GEMSTONES[0];
  const jewelleryAsset = MEDIA_MANIFEST[activeGem.jewelleryImageKey];

  return (
    <section
      id="gemstones"
      style={{ backgroundColor: activeGem.atmosphereBg }}
      className="relative text-[#F4EFE6] py-24 sm:py-32 lg:py-40 transition-colors duration-700 ease-out border-t border-[#F4EFE6]/10 overflow-hidden"
    >
      {/* Restrained atmospheric radial glow matching gemstone colour */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 65% 45%, ${activeGem.primaryHex}38, transparent 58%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#F4EFE6]/12">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C7A972] mb-3">
              Chapter 05 · Macro Photography & 3D Specimens
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl leading-[1.02]">
              The Gemstone{' '}
              <span className="italic transition-colors duration-500" style={{ color: activeGem.primaryHex }}>
                Universe
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#F4EFE6]/16 p-1 bg-[#0B0A09]/55 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`px-4 py-2 rounded-full text-[11px] tracking-[0.16em] uppercase transition-colors whitespace-nowrap ${
                viewMode === '3d'
                  ? 'bg-[#F4EFE6] text-[#0B0A09]'
                  : 'text-[#A8A095] hover:text-[#F4EFE6]'
              }`}
            >
              Interactive 3D
            </button>
            <button
              type="button"
              onClick={() => setViewMode('macro')}
              className={`px-4 py-2 rounded-full text-[11px] tracking-[0.16em] uppercase transition-colors whitespace-nowrap ${
                viewMode === 'macro'
                  ? 'bg-[#F4EFE6] text-[#0B0A09]'
                  : 'text-[#A8A095] hover:text-[#F4EFE6]'
              }`}
            >
              Macro Photo
            </button>
          </div>
        </div>

        {/* Full-bleed photographic overview arc of all 10 gemstones */}
        <div
          onClick={() =>
            openZoom({
              src: MEDIA_MANIFEST.looseGemstonesVault.src,
              alt: MEDIA_MANIFEST.looseGemstonesVault.alt,
              title: 'Ten Loose Specimen Arc',
              subtitle: MEDIA_MANIFEST.looseGemstonesVault.caption,
            })
          }
          className="cinema-float relative mt-8 overflow-hidden bg-[#0B0A09] aspect-[16/6] min-h-[160px] max-h-[260px] flow-soft cursor-zoom-in"
          style={{ boxShadow: '0 32px 70px -28px rgba(0,0,0,0.8)' }}
        >
          <img
            src={MEDIA_MANIFEST.looseGemstonesVault.src}
            alt={MEDIA_MANIFEST.looseGemstonesVault.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="parallax-img smooth-gpu w-full h-[118%] -mt-[9%] object-cover object-[50%_50%] opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/70 via-transparent to-[#0B0A09]/25 pointer-events-none" />
          <p className="absolute bottom-4 left-6 text-[10px] tracking-[0.2em] uppercase text-[#E8E2D8]/85 pointer-events-none">
            Complete Specimen Arc · Select Any Stone Below
          </p>
        </div>

        {/* Gemstone Selector Bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto py-5 border-b border-[#F4EFE6]/10"
          role="tablist"
          aria-label="Select a gemstone"
        >
          {GEMSTONES.map((gem) => {
            const isActive = gem.id === selectedId;
            return (
              <button
                key={gem.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(gem.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] tracking-[0.16em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#F4EFE6]/75 bg-[#F4EFE6]/12 text-[#F4EFE6]'
                    : 'border-[#F4EFE6]/12 text-[#A8A095] hover:text-[#F4EFE6] hover:border-[#F4EFE6]/35'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: gem.primaryHex }}
                  aria-hidden="true"
                />
                <span>{gem.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Stage: Curatorial Story + Real Macro Preview beside 3D/Photo Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div key={activeGem.id} className="animate-aurelle-in">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[#A8A095]">
                <span className="tabular-nums-mono text-[#C7A972]">{activeGem.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeGem.name}</span>
              </div>

              <h3 className="font-serif font-light text-4xl sm:text-5xl text-[#F4EFE6] mt-3 leading-[1.05]">
                {activeGem.tagline}
              </h3>

              <p className="text-[15px] leading-[1.8] text-[#C8C0B4] mt-5 max-w-prose">
                {activeGem.description}
              </p>

              {/* Paired real photographic diptych with flowing organic silhouettes */}
              <div className="grid grid-cols-2 gap-4 mt-7">
                <div
                  onClick={() =>
                    openZoom({
                      src: MEDIA_MANIFEST.looseGemstonesVault.src,
                      alt: `Macro photograph of loose ${activeGem.name}`,
                      title: `${activeGem.name} · Loose Specimen`,
                      subtitle: activeGem.silhouetteNote,
                      objectPosition: activeGem.vaultFocal,
                    })
                  }
                  className="relative aspect-[4/3] overflow-hidden bg-[#0B0A09] flow-oval cursor-zoom-in"
                  style={{ boxShadow: '0 22px 46px -20px rgba(0,0,0,0.8)' }}
                >
                  <img
                    src={MEDIA_MANIFEST.looseGemstonesVault.src}
                    alt={`Macro photograph of loose ${activeGem.name}`}
                    referrerPolicy="no-referrer"
                    style={{
                      objectPosition: activeGem.vaultFocal,
                      transformOrigin: activeGem.vaultFocal,
                      transform: `scale(${activeGem.vaultZoom})`,
                    }}
                    className="w-full h-full object-cover animate-photo-crossfade"
                  />
                  <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.16em] uppercase text-[#F4EFE6]/90 drop-shadow-md whitespace-nowrap">
                    Loose Stone
                  </span>
                </div>

                <div
                  onClick={() =>
                    openZoom({
                      src: jewelleryAsset.src,
                      alt: `${activeGem.name} featured jewellery piece`,
                      title: `${activeGem.name} · In Setting`,
                      subtitle: jewelleryAsset.caption,
                    })
                  }
                  className="relative aspect-[4/3] overflow-hidden bg-[#0B0A09] flow-soft-alt cursor-zoom-in"
                  style={{ boxShadow: '0 22px 46px -20px rgba(0,0,0,0.8)' }}
                >
                  <img
                    src={jewelleryAsset.src}
                    alt={`${activeGem.name} featured jewellery piece — ${jewelleryAsset.alt}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover animate-photo-crossfade"
                  />
                  <span className="absolute bottom-2.5 left-3.5 text-[9px] tracking-[0.16em] uppercase text-[#F4EFE6]/90 drop-shadow-md whitespace-nowrap">
                    In Setting
                  </span>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#F4EFE6]/12">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#A8A095]">
                  Related Archive Pieces
                </p>
                <p className="text-sm text-[#E8E2D8] mt-1 font-serif italic text-[17px]">
                  {activeGem.archiveExamples.join('  ·  ')}
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onFilterGemstone(activeGem.name)}
                  className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.22em] uppercase text-[#F4EFE6] border-b border-[#C7A972] pb-1.5 hover:text-[#C7A972] transition-colors"
                >
                  <span>View {activeGem.name} Pieces in Archive</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            {viewMode === '3d' ? (
              <GemstoneViewer3D gemstone={activeGem} />
            ) : (
              <div
                onClick={() =>
                  openZoom({
                    src: jewelleryAsset.src,
                    alt: `${activeGem.name} macro showcase — ${jewelleryAsset.alt}`,
                    title: activeGem.name,
                    subtitle: jewelleryAsset.caption,
                  })
                }
                className="cinema-float relative w-full h-[420px] sm:h-[480px] lg:h-[540px] bg-[#0B0A09] overflow-hidden flow-soft sheen-sweep cursor-zoom-in"
                style={{ boxShadow: `0 38px 90px -28px rgba(0,0,0,0.88), 0 0 65px -30px ${activeGem.primaryHex}55` }}
              >
                <img
                  key={activeGem.id}
                  src={jewelleryAsset.src}
                  alt={`${activeGem.name} macro showcase — ${jewelleryAsset.alt}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover animate-photo-crossfade animate-ken-burns"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0B0A09]/85 via-transparent to-transparent px-7 py-6">
                  <p className="font-serif italic text-lg text-[#F4EFE6]">
                    {jewelleryAsset.caption}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
