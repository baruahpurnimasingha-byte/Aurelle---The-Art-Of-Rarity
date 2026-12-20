import React, { useEffect, useState } from 'react';
import { Maximize2, ArrowLeft, ArrowRight, Play, Pause, ZoomIn } from 'lucide-react';
import { MASTERPIECES } from '../data/masterpieces';
import { MEDIA_MANIFEST } from '../data/manifest';
import { prefersReducedMotion } from '../lib/webgl';
import { useMicroZoom } from './MicroZoomLightbox';

interface MasterpiecesSectionProps {
  onOpenObjectId: (objectId: string) => void;
}

export const MasterpiecesSection: React.FC<MasterpiecesSectionProps> = ({ onOpenObjectId }) => {
  const { openZoom } = useMicroZoom();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(!prefersReducedMotion());

  const piece = MASTERPIECES[activeIndex];
  const asset = MEDIA_MANIFEST[piece.imageKey];
  const activeView = piece.views[viewIndex] ?? piece.views[0];

  useEffect(() => {
    if (!autoPlay || viewIndex !== 0) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MASTERPIECES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [autoPlay, viewIndex]);

  const selectPiece = (idx: number) => {
    setActiveIndex(idx);
    setViewIndex(0);
  };

  const prevPiece = () => {
    selectPiece((activeIndex - 1 + MASTERPIECES.length) % MASTERPIECES.length);
  };

  const nextPiece = () => {
    selectPiece((activeIndex + 1) % MASTERPIECES.length);
  };

  return (
    <section
      id="masterpieces"
      className="relative bg-[#141210] text-[#F4EFE6] py-24 sm:py-32 lg:py-40 border-t border-[#F4EFE6]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#F4EFE6]/12">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C7A972] mb-3">
              Chapter 04 · Signature Gallery
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl leading-[1.02]">
              Selected <span className="italic text-[#C7A972]">Masterpieces</span>
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4EFE6]/18 hover:border-[#C7A972] text-[10px] tracking-[0.18em] uppercase text-[#E8E2D8] hover:text-[#C7A972] transition-colors whitespace-nowrap"
              aria-label={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
            >
              {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoPlay ? 'Pause Reel' : 'Play Reel'}</span>
            </button>
            <span className="tabular-nums-mono text-xs text-[#A8A095]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(MASTERPIECES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevPiece}
                className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[#F4EFE6]/18 hover:border-[#C7A972] text-[#F4EFE6] hover:text-[#C7A972] transition-colors"
                aria-label="Previous masterpiece"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextPiece}
                className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[#F4EFE6]/18 hover:border-[#C7A972] text-[#F4EFE6] hover:text-[#C7A972] transition-colors"
                aria-label="Next masterpiece"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Exhibition Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 lg:pt-16 items-stretch">
          {/* Dominant photographic stage with smooth crossfade + ambient light sheen */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              onClick={() =>
                openZoom({
                  src: asset.src,
                  alt: `${piece.title} — ${activeView.caption}`,
                  title: piece.title,
                  subtitle: `${piece.gemstoneSummary} · ${piece.metalSummary}`,
                  objectPosition: activeView.objectPosition,
                  actionLabel: 'Full Accession',
                  onAction: () => onOpenObjectId(piece.objectId),
                })
              }
              className="group cinema-float relative aspect-[16/10] w-full overflow-hidden bg-[#0B0A09] flow-soft sheen-sweep cursor-zoom-in"
              style={{ boxShadow: '0 40px 90px -30px rgba(0,0,0,0.88)' }}
            >
              <img
                key={`${piece.id}-${viewIndex}`}
                src={asset.src}
                alt={`${piece.title} — ${activeView.caption}`}
                referrerPolicy="no-referrer"
                style={{
                  objectPosition: activeView.objectPosition,
                  transform: `scale(${activeView.scale})`,
                  transformOrigin: activeView.objectPosition,
                }}
                className={`w-full h-full object-cover animate-photo-crossfade transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  viewIndex === 0 && autoPlay ? 'animate-ken-burns' : ''
                }`}
              />
              <span className="pointer-events-none absolute top-5 right-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0A09]/70 text-[10px] tracking-[0.18em] uppercase text-[#F4EFE6] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-3.5 h-3.5 text-[#C7A972]" />
                <span>Micro Zoom</span>
              </span>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/25 to-transparent px-7 py-5 flex items-center justify-between gap-4">
                <p className="font-serif italic text-sm sm:text-base text-[#F4EFE6]/95">
                  {activeView.caption}
                </p>
                <span className="tabular-nums-mono text-[10px] tracking-[0.14em] text-[#C7A972] shrink-0">
                  {piece.objectId}
                </span>
              </div>
            </div>

            {/* Viewing Angle Selector Tabs */}
            <div className="flex flex-wrap items-center gap-6 mt-5 border-b border-[#F4EFE6]/10 pb-3">
              {piece.views.map((view, idx) => (
                <button
                  key={view.label}
                  type="button"
                  onClick={() => setViewIndex(idx)}
                  className={`text-[11px] tracking-[0.18em] uppercase pb-2 border-b transition-colors whitespace-nowrap ${
                    idx === viewIndex
                      ? 'text-[#F4EFE6] border-[#C7A972]'
                      : 'text-[#A8A095] border-transparent hover:text-[#F4EFE6]'
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          {/* Curatorial Wall Label */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div key={piece.id} className="animate-aurelle-in">
              <div className="flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-[#A8A095]">
                <span className="tabular-nums-mono text-[#C7A972]">{piece.index}</span>
                <span aria-hidden="true">·</span>
                <span>{piece.category}</span>
              </div>

              <h3 className="font-serif font-light text-3xl sm:text-5xl text-[#F4EFE6] mt-3 leading-[1.06]">
                {piece.title}
              </h3>

              <p className="text-[15px] leading-[1.75] text-[#C8C0B4] mt-6">
                {piece.editorialNote}
              </p>

              <dl className="mt-8 divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10 text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#A8A095] shrink-0">
                    Object ID
                  </dt>
                  <dd className="tabular-nums-mono text-xs text-[#F4EFE6] text-right">
                    {piece.objectId}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#A8A095] shrink-0">
                    Gemstones
                  </dt>
                  <dd className="text-xs text-[#F4EFE6] text-right">{piece.gemstoneSummary}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#A8A095] shrink-0">
                    Metalwork
                  </dt>
                  <dd className="text-xs text-[#F4EFE6] text-right">{piece.metalSummary}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#A8A095] shrink-0">
                    Classification
                  </dt>
                  <dd className="text-xs text-[#C7A972] text-right">{piece.conceptualStatus}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenObjectId(piece.objectId)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-[#C7A972]/65 text-[#F4EFE6] text-[11px] tracking-[0.22em] uppercase hover:bg-[#C7A972] hover:text-[#0B0A09] transition-colors whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect Full Accession</span>
              </button>
            </div>
          </div>
        </div>

        {/* 10-Thumbnail Photographic Strip with flowing organic corners */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3.5 mt-14 pt-8 border-t border-[#F4EFE6]/10">
          {MASTERPIECES.map((item, idx) => {
            const thumb = MEDIA_MANIFEST[item.imageKey];
            const isSelected = idx === activeIndex;
            const thumbMask = idx % 2 === 0 ? 'flow-soft' : 'flow-soft-alt';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPiece(idx)}
                className={`group text-left transition-all duration-500 ${
                  isSelected ? 'opacity-100 -translate-y-1.5 scale-[1.03]' : 'opacity-50 hover:opacity-95'
                }`}
              >
                <div
                  className={`aspect-[4/3] overflow-hidden bg-[#0B0A09] ${thumbMask} transition-shadow duration-500`}
                  style={{
                    boxShadow: isSelected
                      ? '0 10px 28px -8px rgba(199,169,114,0.45)'
                      : '0 8px 20px -12px rgba(0,0,0,0.7)',
                  }}
                >
                  <img
                    src={thumb.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <p className="tabular-nums-mono text-[9.5px] text-[#C7A972] mt-2">{item.index}</p>
                <p className="font-serif text-xs text-[#F4EFE6] leading-tight mt-0.5 truncate">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
