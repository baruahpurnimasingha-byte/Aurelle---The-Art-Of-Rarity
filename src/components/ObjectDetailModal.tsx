import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { JewelleryArchiveItem } from '../data/archive';
import { MEDIA_MANIFEST } from '../data/manifest';
import { useMicroZoom } from './MicroZoomLightbox';

interface ObjectDetailModalProps {
  item: JewelleryArchiveItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ObjectDetailModal: React.FC<ObjectDetailModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
}) => {
  const { openZoom } = useMicroZoom();
  const [angleIdx, setAngleIdx] = useState(0);

  useEffect(() => {
    setAngleIdx(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  const primaryPhoto = item.photoKey ? MEDIA_MANIFEST[item.photoKey] : MEDIA_MANIFEST.heroRing;

  const views = [
    {
      label: 'Primary Study',
      src: primaryPhoto.src,
      focal: item.photoFocal || '50% 50%',
      scale: 1,
    },
    {
      label: 'Macro Detail',
      src: primaryPhoto.src,
      focal: item.photoFocal || '50% 50%',
      scale: 1.7,
    },
    {
      label: 'Setting Study',
      src: MEDIA_MANIFEST.macroCraftsmanship.src,
      focal: '44% 50%',
      scale: 1.25,
    },
  ];

  const activeView = views[angleIdx] ?? views[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0A09]/92 flex items-center justify-center p-0 sm:p-6 lg:p-10 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="accession-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl bg-[#141210] text-[#F4EFE6] rounded-[28px] overflow-hidden shadow-[0_50px_120px_-20px_rgba(0,0,0,0.92)] flex flex-col lg:grid lg:grid-cols-12 max-h-[100dvh] sm:max-h-[90dvh] overflow-y-auto animate-photo-crossfade">
        {/* Top Close / Back bar on mobile */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4EFE6]/12 lg:hidden">
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] tracking-[0.2em] uppercase text-[#C7A972]"
          >
            ← Back to Archive
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#F4EFE6]"
            aria-label="Close detail view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Left: Full Photographic Artwork Stage */}
        <div className="lg:col-span-7 relative bg-[#0B0A09] flex flex-col justify-between min-h-[340px] sm:min-h-[480px] overflow-hidden p-4 sm:p-6">
          <div
            className="relative flex-1 overflow-hidden cursor-zoom-in flow-soft"
            onClick={() =>
              openZoom({
                src: activeView.src,
                alt: `${item.name} — ${activeView.label}`,
                title: item.name,
                subtitle: `${item.id} · ${activeView.label}`,
                objectPosition: activeView.focal,
              })
            }
          >
            <img
              key={`${item.id}-${angleIdx}`}
              src={activeView.src}
              alt={`${item.name} — ${activeView.label}`}
              referrerPolicy="no-referrer"
              style={{
                objectPosition: activeView.focal,
                transform: `scale(${activeView.scale})`,
                transformOrigin: activeView.focal,
              }}
              className="w-full h-full max-h-[66dvh] object-cover animate-photo-crossfade transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openZoom({
                  src: activeView.src,
                  alt: `${item.name} — ${activeView.label}`,
                  title: item.name,
                  subtitle: `${item.id} · ${activeView.label}`,
                  objectPosition: activeView.focal,
                });
              }}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#141210]/90 text-[10px] tracking-[0.18em] uppercase text-[#F4EFE6] hover:bg-[#C7A972] hover:text-[#0B0A09] transition-colors"
              aria-label="Open 600% micro zoom view"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Micro Zoom</span>
            </button>
          </div>

          {/* Multi-angle selector bar */}
          <div className="flex items-center gap-2 px-3 py-2 bg-[#0E0D0C] border border-[#F4EFE6]/10 mt-3 rounded-full self-center">
            {views.map((view, idx) => (
              <button
                key={view.label}
                type="button"
                onClick={() => setAngleIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-[10px] tracking-[0.16em] uppercase transition-colors whitespace-nowrap ${
                  idx === angleIdx
                    ? 'bg-[#C7A972] text-[#0B0A09]'
                    : 'text-[#A8A095] hover:text-[#F4EFE6]'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Accession Metadata Wall Label */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="hidden lg:flex items-center justify-between mb-6">
              <button
                type="button"
                onClick={onClose}
                className="text-[11px] tracking-[0.2em] uppercase text-[#A8A095] hover:text-[#C7A972] transition-colors"
              >
                ← Back to Archive
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#A8A095] hover:text-[#F4EFE6] hover:bg-[#F4EFE6]/8 transition-colors"
                aria-label="Close detail view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-[#C7A972]">
              <span className="tabular-nums-mono">{item.id}</span>
              <span aria-hidden="true">·</span>
              <span>{item.category}</span>
            </div>

            <h2
              id="accession-modal-title"
              className="font-serif font-light text-3xl sm:text-4xl text-[#F4EFE6] mt-3 leading-[1.06]"
            >
              {item.name}
            </h2>

            <p className="text-sm sm:text-[15px] leading-[1.75] text-[#C8C0B4] mt-5">
              {item.description}
            </p>

            {/* Structured Accession Definition List */}
            <dl className="mt-7 divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10 text-xs">
              <div className="py-3 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">Typology</dt>
                <dd className="text-[#F4EFE6] text-right">{item.type}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">
                  Primary Stone
                </dt>
                <dd className="text-[#F4EFE6] text-right">{item.gemstone}</dd>
              </div>
              {item.secondaryStone && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">
                    Accent Stone
                  </dt>
                  <dd className="text-[#F4EFE6] text-right">{item.secondaryStone}</dd>
                </div>
              )}
              <div className="py-3 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">Metal Finish</dt>
                <dd className="text-[#F4EFE6] text-right">{item.metal}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">Cut Study</dt>
                <dd className="text-[#F4EFE6] text-right capitalize">{item.cut}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">Setting</dt>
                <dd className="text-[#F4EFE6] text-right">{item.setting}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="uppercase tracking-[0.15em] text-[#A8A095] shrink-0">Status</dt>
                <dd className="text-[#C7A972] text-right">{item.statusNote}</dd>
              </div>
            </dl>
          </div>

          {/* Prev / Next Archive traversal */}
          <div className="mt-8 pt-5 border-t border-[#F4EFE6]/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#E8E2D8] hover:text-[#C7A972] transition-colors py-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#E8E2D8] hover:text-[#C7A972] transition-colors py-1.5"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
