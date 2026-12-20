import React from 'react';
import { ZoomIn } from 'lucide-react';
import { MEDIA_MANIFEST } from '../data/manifest';
import { useMicroZoom } from './MicroZoomLightbox';

export const PhilosophySection: React.FC = () => {
  const { openZoom } = useMicroZoom();
  return (
    <section
      id="philosophy"
      className="relative bg-[#F5F1EA] text-[#1A1714] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Chapter header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-8 border-b border-[#1A1714]/14">
          <span className="text-[11px] tracking-[0.24em] uppercase text-[#7A5E36]">
            Chapter 02 · The Philosophy
          </span>
          <span className="text-xs text-[#5C554C]">
            Curatorial Statement · Conceptual Digital Exhibition
          </span>
        </div>

        {/* Asymmetric editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 lg:pt-20 items-start">
          {/* Oversized serif heading + prose column */}
          <div className="lg:col-span-6 lg:pr-6 reveal-block">
            <h2 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.6rem] leading-[0.98] tracking-[-0.01em] text-[#1A1714]">
              Beyond Ornament.
              <br />
              <span className="italic text-[#7A5E36]">Into Art.</span>
            </h2>

            <div className="mt-10 space-y-5 max-w-prose text-[15px] sm:text-[16px] leading-[1.85] text-[#353029]">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.82] first-letter:text-[#1A1714]">
                AURELLE is a quiet gallery shaped by proportion, shadow, and light. Every piece
                stands alone against obsidian, slate, and parchment—freed from distraction so form
                and facet take center stage.
              </p>
              <p className="text-xs text-[#6B6257] pt-3 border-t border-[#1A1714]/12">
                All works shown are conceptual exhibition studies.
              </p>
            </div>

            {/* Key editorial metrics (unboxed, clean hairline) */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[#1A1714]/14">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#1A1714] tabular-nums">18</p>
                <p className="text-xs text-[#5C554C] mt-1 tracking-wide">Original Studies</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#1A1714] tabular-nums">100</p>
                <p className="text-xs text-[#5C554C] mt-1 tracking-wide">Archive Objects</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#1A1714] tabular-nums">10</p>
                <p className="text-xs text-[#5C554C] mt-1 tracking-wide">3D Stone Cuts</p>
              </div>
            </div>
          </div>

          {/* Layered macro photography composition with flowing organic contours */}
          <div className="lg:col-span-6 relative reveal-block">
            <figure
              onClick={() =>
                openZoom({
                  src: MEDIA_MANIFEST.macroCraftsmanship.src,
                  alt: MEDIA_MANIFEST.macroCraftsmanship.alt,
                  title: 'Micro-Pavé & Platinum Prongs',
                  subtitle: MEDIA_MANIFEST.macroCraftsmanship.caption,
                })
              }
              className="group cinema-float relative overflow-hidden bg-[#1A1714] sheen-sweep aspect-[16/10] flow-soft cursor-zoom-in"
              style={{ boxShadow: '0 32px 70px -28px rgba(26,23,20,0.42)' }}
            >
              <img
                src={MEDIA_MANIFEST.macroCraftsmanship.src}
                alt={MEDIA_MANIFEST.macroCraftsmanship.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="parallax-img smooth-gpu w-full h-[116%] -mt-[8%] object-cover"
              />
              <span className="pointer-events-none absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0B0A09]/65 text-[#F4EFE6] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4" />
              </span>
            </figure>
            <figcaption className="mt-4 px-2 flex items-baseline justify-between gap-4 text-xs text-[#5C554C]">
              <span className="font-serif italic text-[14px]">
                Micro-pavé setting & sculpted platinum prongs.
              </span>
              <span className="tabular-nums-mono text-[10px] shrink-0">AUR-06</span>
            </figcaption>

            {/* Secondary flowing arch study */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-12 gap-8 items-end">
              <div
                onClick={() =>
                  openZoom({
                    src: MEDIA_MANIFEST.pearlDiamondCollar.src,
                    alt: MEDIA_MANIFEST.pearlDiamondCollar.alt,
                    title: 'Pearl & Diamond Collar',
                    subtitle: MEDIA_MANIFEST.pearlDiamondCollar.caption,
                  })
                }
                className="group sm:col-span-7 cinema-float relative overflow-hidden bg-[#1A1714] sheen-sweep aspect-[4/3] flow-arch cursor-zoom-in"
                style={{ boxShadow: '0 28px 60px -26px rgba(26,23,20,0.38)' }}
              >
                <img
                  src={MEDIA_MANIFEST.pearlDiamondCollar.src}
                  alt={MEDIA_MANIFEST.pearlDiamondCollar.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="parallax-img smooth-gpu w-full h-[116%] -mt-[8%] object-cover object-center"
                />
                <span className="pointer-events-none absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0B0A09]/65 text-[#F4EFE6] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="sm:col-span-5 pb-2">
                <p className="font-serif italic text-xl text-[#1A1714] leading-snug">
                  “Light reveals the discipline hidden beneath every curve.”
                </p>
                <p className="text-xs text-[#5C554C] mt-3">
                  Pearl & baguette diamond collar study.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
