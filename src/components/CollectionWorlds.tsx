import React from 'react';
import { ArrowUpRight, ZoomIn } from 'lucide-react';
import { COLLECTION_WORLDS, type CollectionCategory, type CollectionWorld } from '../data/collections';
import { MEDIA_MANIFEST } from '../data/manifest';
import { useMicroZoom } from './MicroZoomLightbox';

interface CollectionWorldsProps {
  onSelectCollection: (category: CollectionCategory) => void;
}

const WORLD_MASKS = [
  'flow-oval',
  'flow-arch',
  'flow-dome',
  'flow-soft-alt',
  'flow-arch',
  'flow-soft',
  'flow-dome',
  'flow-oval',
  'flow-soft-alt',
  'flow-soft',
] as const;

const CollectionVisual: React.FC<{
  world: CollectionWorld;
  aspectClass: string;
  maskClass: string;
  onEnter: () => void;
}> = ({ world, aspectClass, maskClass, onEnter }) => {
  const { openZoom } = useMicroZoom();
  const asset = MEDIA_MANIFEST[world.imageKey];
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        openZoom({
          src: asset.src,
          alt: `${world.category} collection — ${asset.alt}`,
          title: world.title,
          subtitle: `${world.category} · ${world.description}`,
          objectPosition: world.imageFocal || 'center center',
          actionLabel: `Enter ${world.category}`,
          onAction: onEnter,
        });
      }}
      className={`cinema-float relative w-full overflow-hidden bg-[#141210] sheen-sweep transition-shadow duration-700 cursor-zoom-in ${maskClass} ${aspectClass}`}
      style={{
        boxShadow: `0 36px 80px -32px rgba(0,0,0,0.82), 0 0 60px -28px ${world.accentHex}38`,
      }}
    >
      <img
        src={asset.src}
        alt={`${world.category} collection — ${asset.alt}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        style={{ objectPosition: world.imageFocal || 'center center' }}
        className="parallax-img smooth-gpu w-full h-[116%] -mt-[8%] object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/58 via-transparent to-[#0B0A09]/10 opacity-75 group-hover:opacity-45 transition-opacity duration-700 pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute top-5 right-6 inline-flex items-center gap-2 tabular-nums-mono text-[10px] tracking-[0.2em] text-[#F4EFE6]/90 pointer-events-none drop-shadow-md"
        aria-hidden="true"
      >
        <ZoomIn className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#C7A972]" />
        <span>{world.index}</span>
      </span>
    </div>
  );
};

export const CollectionWorlds: React.FC<CollectionWorldsProps> = ({ onSelectCollection }) => {
  const rings = COLLECTION_WORLDS[0];
  const necklaces = COLLECTION_WORLDS[1];
  const earrings = COLLECTION_WORLDS[2];
  const bracelets = COLLECTION_WORLDS[3];
  const pendants = COLLECTION_WORLDS[4];
  const brooches = COLLECTION_WORLDS[5];
  const tiaras = COLLECTION_WORLDS[6];
  const cuffs = COLLECTION_WORLDS[7];
  const anklets = COLLECTION_WORLDS[8];
  const sets = COLLECTION_WORLDS[9];

  const renderWorldMeta = (world: CollectionWorld, compact = false) => (
    <div className={compact ? 'pt-6 px-1' : 'flex flex-col justify-between h-full py-4'}>
      <div>
        <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#A8A095]">
          <span className="tabular-nums-mono text-[#C7A972]">{world.index}</span>
          <span aria-hidden="true">·</span>
          <span>{world.subtitle}</span>
        </div>
        <h3
          className={`font-serif font-light text-[#F4EFE6] mt-2.5 group-hover:text-[#C7A972] transition-colors ${
            compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.03]'
          }`}
        >
          {world.title}
        </h3>
      </div>
      <div className="mt-4">
        <span className="inline-flex items-center gap-2 text-[10.5px] tracking-[0.22em] uppercase text-[#F4EFE6]/90 border-b border-[#C7A972]/55 pb-1 group-hover:text-[#C7A972] transition-colors">
          <span>Enter {world.category}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </div>
  );

  return (
    <section
      id="collections"
      className="relative bg-[#0B0A09] text-[#F4EFE6] py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#F4EFE6]/12">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C7A972] mb-3">
              Ten Unique Exhibitions
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl leading-[1.02]">
              The Collection <span className="italic text-[#C7A972]">Worlds</span>
            </h2>
          </div>
          <p className="font-serif italic text-lg text-[#C8C0B4]/85 max-w-sm leading-relaxed">
            Ten distinct silhouettes, ten unique photographs.
          </p>
        </div>

        <div className="mt-16 lg:mt-24 space-y-24 lg:space-y-32">
          {/* Row 1: 01 Rings — Full-width cinematic split */}
          <button
            type="button"
            onClick={() => onSelectCollection(rings.category)}
            className="group w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch reveal-block"
          >
            <div className="lg:col-span-8">
              <CollectionVisual
                world={rings}
                aspectClass="aspect-[16/10] lg:h-[520px]"
                maskClass={WORLD_MASKS[0]}
                onEnter={() => onSelectCollection(rings.category)}
              />
            </div>
            <div className="lg:col-span-4 flex flex-col justify-center py-2">
              {renderWorldMeta(rings)}
            </div>
          </button>

          {/* Row 2: 02 Necklaces + 03 Earrings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <button
              type="button"
              onClick={() => onSelectCollection(necklaces.category)}
              className="group lg:col-span-7 text-left reveal-block"
            >
              <CollectionVisual
                world={necklaces}
                aspectClass="aspect-[4/3]"
                maskClass={WORLD_MASKS[1]}
                onEnter={() => onSelectCollection(necklaces.category)}
              />
              {renderWorldMeta(necklaces, true)}
            </button>
            <button
              type="button"
              onClick={() => onSelectCollection(earrings.category)}
              className="group lg:col-span-5 lg:mt-20 text-left reveal-block"
            >
              <CollectionVisual
                world={earrings}
                aspectClass="aspect-[3/4] max-h-[580px]"
                maskClass={WORLD_MASKS[2]}
                onEnter={() => onSelectCollection(earrings.category)}
              />
              {renderWorldMeta(earrings, true)}
            </button>
          </div>

          {/* Row 3: 05 Pendants + 04 Bracelets */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <button
              type="button"
              onClick={() => onSelectCollection(pendants.category)}
              className="group lg:col-span-4 text-left order-2 lg:order-1 reveal-block"
            >
              <CollectionVisual
                world={pendants}
                aspectClass="aspect-[3/4] max-h-[540px]"
                maskClass={WORLD_MASKS[4]}
                onEnter={() => onSelectCollection(pendants.category)}
              />
              {renderWorldMeta(pendants, true)}
            </button>
            <button
              type="button"
              onClick={() => onSelectCollection(bracelets.category)}
              className="group lg:col-span-8 text-left order-1 lg:order-2 reveal-block"
            >
              <CollectionVisual
                world={bracelets}
                aspectClass="aspect-[16/9]"
                maskClass={WORLD_MASKS[3]}
                onEnter={() => onSelectCollection(bracelets.category)}
              />
              {renderWorldMeta(bracelets, true)}
            </button>
          </div>

          {/* Row 4: 06 Brooches + 08 Cuffs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <button
              type="button"
              onClick={() => onSelectCollection(brooches.category)}
              className="group lg:col-span-6 text-left reveal-block"
            >
              <CollectionVisual
                world={brooches}
                aspectClass="aspect-[4/3]"
                maskClass={WORLD_MASKS[5]}
                onEnter={() => onSelectCollection(brooches.category)}
              />
              {renderWorldMeta(brooches, true)}
            </button>
            <button
              type="button"
              onClick={() => onSelectCollection(cuffs.category)}
              className="group lg:col-span-6 lg:mt-16 text-left reveal-block"
            >
              <CollectionVisual
                world={cuffs}
                aspectClass="aspect-[4/3]"
                maskClass={WORLD_MASKS[7]}
                onEnter={() => onSelectCollection(cuffs.category)}
              />
              {renderWorldMeta(cuffs, true)}
            </button>
          </div>

          {/* Row 5: 07 Tiaras — Panoramic installation */}
          <button
            type="button"
            onClick={() => onSelectCollection(tiaras.category)}
            className="group w-full text-left block reveal-block"
          >
            <CollectionVisual
              world={tiaras}
              aspectClass="aspect-[16/9] max-h-[600px]"
              maskClass={WORLD_MASKS[6]}
              onEnter={() => onSelectCollection(tiaras.category)}
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-end px-1">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#A8A095]">
                  <span className="tabular-nums-mono text-[#C7A972]">{tiaras.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tiaras.subtitle}</span>
                </div>
                <h3 className="font-serif font-light text-3xl sm:text-5xl text-[#F4EFE6] mt-2 group-hover:text-[#C7A972] transition-colors">
                  {tiaras.title}
                </h3>
              </div>
              <div className="lg:col-span-5 flex flex-col lg:items-end justify-end">
                <span className="mt-4 inline-flex items-center gap-2 text-[10.5px] tracking-[0.22em] uppercase text-[#F4EFE6]/90 border-b border-[#C7A972]/55 pb-1 group-hover:text-[#C7A972] transition-colors">
                  <span>Enter {tiaras.category}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </button>

          {/* Row 6: 09 Anklets + 10 Jewellery Sets */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <button
              type="button"
              onClick={() => onSelectCollection(anklets.category)}
              className="group lg:col-span-5 text-left reveal-block"
            >
              <CollectionVisual
                world={anklets}
                aspectClass="aspect-[4/3]"
                maskClass={WORLD_MASKS[8]}
                onEnter={() => onSelectCollection(anklets.category)}
              />
              {renderWorldMeta(anklets, true)}
            </button>
            <button
              type="button"
              onClick={() => onSelectCollection(sets.category)}
              className="group lg:col-span-7 text-left reveal-block"
            >
              <CollectionVisual
                world={sets}
                aspectClass="aspect-[16/10]"
                maskClass={WORLD_MASKS[9]}
                onEnter={() => onSelectCollection(sets.category)}
              />
              {renderWorldMeta(sets, true)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
