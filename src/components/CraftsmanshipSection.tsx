import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { MEDIA_MANIFEST } from '../data/manifest';
import { useMicroZoom } from './MicroZoomLightbox';

interface CraftDetail {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  imageKey: keyof typeof MEDIA_MANIFEST;
  focal: string;
  scale: number;
}

const CRAFT_DETAILS: CraftDetail[] = [
  {
    id: 'prongs',
    index: '01',
    title: 'Split Claw Prongs',
    subtitle: 'Structural Suspension',
    description:
      'Tiny tapered claws curve inward to secure the girdle with minimal surface occlusion—engineered to balance security with maximum lateral light entry.',
    imageKey: 'macroCraftsmanship',
    focal: '48% 50%',
    scale: 1.9,
  },
  {
    id: 'pave',
    index: '02',
    title: 'Micro-Pavé Geometry',
    subtitle: 'Continuous Light Fields',
    description:
      'Uniform stone intervals sit recessed inside whisper-fine beads so supporting metal visually dissolves beneath a quiet horizon of reflection.',
    imageKey: 'macroCraftsmanship',
    focal: '37% 44%',
    scale: 1.95,
  },
  {
    id: 'engraving',
    index: '03',
    title: 'Hand-Engraved Relief',
    subtitle: 'Warm Satin Texture',
    description:
      'Carved scrollwork cuts light into alternating bright ridges and matte recesses, giving brushed warm gold sculptural weight beside cool platinum.',
    imageKey: 'macroCraftsmanship',
    focal: '16% 52%',
    scale: 1.85,
  },
  {
    id: 'facets',
    index: '04',
    title: 'Architectural Faceting',
    subtitle: 'Stepped Light Chambers',
    description:
      'From crisp triangular brilliance to stepped octagonal emerald chambers, facet symmetry determines whether colour shimmers sharply or rests calmly.',
    imageKey: 'emeraldNecklace',
    focal: '41% 62%',
    scale: 1.85,
  },
  {
    id: 'satin',
    index: '05',
    title: 'Satin & Mirror Contrast',
    subtitle: 'Surface Finish Study',
    description:
      'Directional brushed textures soften ambient glare along sweeping shoulders while mirror-polished bevels catch sharp silver edges.',
    imageKey: 'heroRing',
    focal: '26% 52%',
    scale: 1.8,
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const { openZoom } = useMicroZoom();
  const [activeId, setActiveId] = useState(CRAFT_DETAILS[0].id);
  const active = CRAFT_DETAILS.find((d) => d.id === activeId) ?? CRAFT_DETAILS[0];
  const asset = MEDIA_MANIFEST[active.imageKey];

  return (
    <section
      id="craftsmanship"
      className="relative bg-[#0B0A09] text-[#F4EFE6] py-24 sm:py-32 lg:py-40 border-t border-[#F4EFE6]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end pb-12 border-b border-[#F4EFE6]/12">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C7A972] mb-3">
              Chapter 06 · Anatomy of Making
            </p>
            <h2 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[0.98]">
              Beauty Is Built
              <br />
              <span className="italic text-[#C7A972]">in the Details.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#A8A095]">
              Closer inspection shifts focus from silhouette to joinery. Select any discipline below
              to study pure macro jewellery construction—metalwork, settings, engraving, and facets.
            </p>
          </div>
        </div>

        {/* Interactive Macro Exhibition Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 lg:pt-16 items-stretch">
          {/* Interactive discipline list */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#F4EFE6]/10 border-b border-[#F4EFE6]/10">
            {CRAFT_DETAILS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`text-left py-6 transition-colors group ${
                    isActive ? 'text-[#F4EFE6]' : 'text-[#8C847A] hover:text-[#E8E2D8]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`tabular-nums-mono text-xs transition-colors ${
                          isActive ? 'text-[#C7A972]' : 'text-[#665F56]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-light">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      className={`h-px w-8 transition-all ${
                        isActive ? 'bg-[#C7A972] w-12' : 'bg-[#F4EFE6]/15 group-hover:w-10'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {isActive && (
                    <div className="pl-9 mt-3 pr-2">
                      <p className="text-[11px] tracking-[0.18em] uppercase text-[#C7A972] mb-1.5">
                        {item.subtitle}
                      </p>
                      <p className="text-sm leading-relaxed text-[#C8C0B4]">{item.description}</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Macro Lens Viewport with flowing organic aperture */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              onClick={() =>
                openZoom({
                  src: asset.src,
                  alt: `${active.title} macro detail — ${asset.alt}`,
                  title: active.title,
                  subtitle: active.description,
                  objectPosition: active.focal,
                })
              }
              className="group cinema-float relative aspect-[16/11] w-full overflow-hidden bg-[#141210] flow-soft sheen-sweep cursor-zoom-in"
              style={{ boxShadow: '0 40px 90px -30px rgba(0,0,0,0.9)' }}
            >
              <img
                key={active.id}
                src={asset.src}
                alt={`${active.title} macro detail — ${asset.alt}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                style={{
                  objectPosition: active.focal,
                  transform: `scale(${active.scale})`,
                  transformOrigin: active.focal,
                }}
                className="w-full h-full object-cover animate-photo-crossfade transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <span className="pointer-events-none absolute top-5 right-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0A09]/70 text-[10px] tracking-[0.18em] uppercase text-[#F4EFE6] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-3.5 h-3.5 text-[#C7A972]" />
                <span>Micro Zoom</span>
              </span>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, transparent 56%, rgba(11,10,9,0.5) 100%)',
                }}
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0B0A09]/82 via-[#0B0A09]/20 to-transparent px-7 py-5 flex items-center justify-between gap-4">
                <span className="font-serif italic text-sm sm:text-base text-[#F4EFE6]">
                  {active.title}
                </span>
                <span className="tabular-nums-mono text-[10px] text-[#C7A972] shrink-0">
                  {Math.round(active.scale * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
