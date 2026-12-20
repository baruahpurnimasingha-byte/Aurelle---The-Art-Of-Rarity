import React from 'react';
import { ArrowUp } from 'lucide-react';
import { MEDIA_MANIFEST, MARQUEE_GALLERY_KEYS } from '../data/manifest';
import { useMicroZoom } from './MicroZoomLightbox';

interface GrandFinaleProps {
  onNavigateSection: (sectionId: string) => void;
}

export const GrandFinale: React.FC<GrandFinaleProps> = ({ onNavigateSection }) => {
  const { openZoom } = useMicroZoom();
  const marqueeList = [...MARQUEE_GALLERY_KEYS, ...MARQUEE_GALLERY_KEYS];

  return (
    <footer className="relative bg-[#0B0A09] text-[#F4EFE6] pt-24 sm:pt-32 lg:pt-40 pb-14 border-t border-[#F4EFE6]/10 overflow-hidden">
      {/* Infinite slow photographic gallery marquee displaying all 18 pure jewellery photographs */}
      <div className="relative w-full overflow-hidden pb-16 sm:pb-24">
        <div className="flex w-max items-center gap-6 sm:gap-8 animate-gallery-marquee">
          {marqueeList.map((key, idx) => {
            const asset = MEDIA_MANIFEST[key];
            const maskClass =
              idx % 4 === 0
                ? 'flow-arch'
                : idx % 4 === 1
                ? 'flow-soft'
                : idx % 4 === 2
                ? 'flow-oval'
                : 'flow-soft-alt';
            const offset = idx % 2 === 0 ? 'translate-y-0' : '-translate-y-3';
            return (
              <div
                key={`${key}-${idx}`}
                onClick={() =>
                  openZoom({
                    src: asset.src,
                    alt: asset.alt,
                    title: asset.subject,
                    subtitle: asset.caption,
                  })
                }
                className={`relative w-56 sm:w-72 lg:w-80 aspect-[4/3.6] shrink-0 overflow-hidden bg-[#141210] sheen-sweep cursor-zoom-in ${maskClass} ${offset} transition-transform duration-700 hover:scale-[1.04]`}
                style={{ boxShadow: '0 26px 55px -24px rgba(0,0,0,0.85)' }}
              >
                <img
                  src={asset.src}
                  alt={asset.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-108 transition-all duration-700"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Closing Exhibition Statement */}
        <div className="max-w-4xl mx-auto text-center py-12 sm:py-20 reveal-block">
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#C7A972] mb-6">
            Chapter 08 · The Grand Finale
          </p>
          <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] tracking-[0.01em] text-[#F4EFE6]">
            Rarity is not simply what is rare.
            <br />
            <span className="italic text-[#C7A972]">It is what remains unforgettable.</span>
          </h2>
          <p className="font-calligraphy calligraphy-gold text-6xl sm:text-7xl leading-tight mt-10 py-1">
            Aurelle
          </p>
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#A8A095] mt-1">
            The Art of Rarity
          </p>
        </div>

        {/* Refined Exhibition Footer */}
        <div className="pt-12 border-t border-[#F4EFE6]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 text-sm">
          <div className="lg:col-span-5">
            <p className="font-calligraphy calligraphy-gold text-4xl leading-none">Aurelle</p>
            <p className="text-xs leading-relaxed text-[#A8A095] mt-4 max-w-sm">
              An original digital museum exhibition studying fine jewellery form, optical stone
              geometry, and artisanal construction. All objects represent conceptual studies; no
              real-world provenance or commercial listings are presented.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C7A972] mb-4">
              Exhibition Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-xs text-[#A8A095]">
              {[
                { id: 'exhibition', label: 'Exhibition' },
                { id: 'philosophy', label: 'About' },
                { id: 'collections', label: 'Collections' },
                { id: 'masterpieces', label: 'Masterpieces' },
                { id: 'gemstones', label: 'Gemstones' },
                { id: 'craftsmanship', label: 'Craftsmanship' },
                { id: 'archive', label: 'The Archive' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.id);
                    }}
                    className="hover:text-[#F4EFE6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end">
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C7A972] mb-3 lg:text-right">
                Credits
              </p>
              <p className="text-xs text-[#A8A095] leading-relaxed lg:text-right">
                Curated Museum Photography · Three.js 3D Studies · GSAP Choreography
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-8 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#E8E2D8] hover:text-[#C7A972] border-b border-[#F4EFE6]/25 hover:border-[#C7A972] pb-1 transition-colors"
            >
              <span>Return to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F4EFE6]/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7D756C]">
          <p>© {new Date().getFullYear()} AURELLE — The Art of Rarity. Conceptual Exhibition.</p>
          <p>Jewellery-only digital archive · 100 distinct studies</p>
        </div>
      </div>
    </footer>
  );
};
