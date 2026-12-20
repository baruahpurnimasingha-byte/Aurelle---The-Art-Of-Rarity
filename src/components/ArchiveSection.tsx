import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpDown, ZoomIn } from 'lucide-react';
import {
  ARCHIVE_ITEMS,
  ARCHIVE_CATEGORIES,
  ARCHIVE_GEMSTONES,
  ARCHIVE_TYPES,
  type JewelleryArchiveItem,
} from '../data/archive';
import { MEDIA_MANIFEST } from '../data/manifest';
import { useMicroZoom } from './MicroZoomLightbox';

export interface ArchiveFilterState {
  search: string;
  category: string;
  gemstone: string;
  type: string;
  sortBy: 'default' | 'name-asc' | 'name-desc' | 'category';
}

interface ArchiveSectionProps {
  filters: ArchiveFilterState;
  onChangeFilters: (next: ArchiveFilterState) => void;
  onClearFilters: () => void;
  onSelectObject: (item: JewelleryArchiveItem) => void;
}

export const ArchiveSection: React.FC<ArchiveSectionProps> = ({
  filters,
  onChangeFilters,
  onClearFilters,
  onSelectObject,
}) => {
  const { openZoom } = useMicroZoom();
  const [showAll, setShowAll] = useState(false);

  const filteredItems = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const list = ARCHIVE_ITEMS.filter((item) => {
      if (filters.category !== 'All' && item.category !== filters.category) return false;
      if (filters.gemstone !== 'All' && item.gemstone !== filters.gemstone) return false;
      if (filters.type !== 'All' && item.type !== filters.type) return false;
      if (q) {
        const hay = `${item.id} ${item.name} ${item.category} ${item.gemstone} ${item.metal} ${item.type} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (filters.sortBy === 'name-desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    if (filters.sortBy === 'category') {
      return [...list].sort(
        (a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
      );
    }
    return list;
  }, [filters]);

  const hasActiveFilter =
    filters.search.trim() !== '' ||
    filters.category !== 'All' ||
    filters.gemstone !== 'All' ||
    filters.type !== 'All' ||
    filters.sortBy !== 'default';

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 24);

  return (
    <section
      id="archive"
      className="relative bg-[#F5F1EA] text-[#1A1714] py-24 sm:py-32 lg:py-40 border-t border-[#1A1714]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#1A1714]/15">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#7A5E36] mb-3">
              Chapter 07 · Complete Catalogue
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl leading-[1.02] text-[#1A1714]">
              The 100-Piece <span className="italic text-[#7A5E36]">Archive</span>
            </h2>
          </div>
          <div className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-[#5C554C]">
              One hundred distinct conceptual jewellery records across ten categories, illustrated
              through curated museum photography and macro study crops.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-5 border-b border-[#1A1714]/12">
          <button
            type="button"
            onClick={() => {
              onChangeFilters({ ...filters, category: 'All' });
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
              filters.category === 'All'
                ? 'bg-[#1A1714] text-[#F5F1EA] border-[#1A1714]'
                : 'bg-transparent text-[#5C554C] border-[#1A1714]/15 hover:border-[#1A1714]/45 hover:text-[#1A1714]'
            }`}
          >
            All ({ARCHIVE_ITEMS.length})
          </button>
          {ARCHIVE_CATEGORIES.map((cat) => {
            const count = ARCHIVE_ITEMS.filter((i) => i.category === cat).length;
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onChangeFilters({ ...filters, category: cat });
                  setShowAll(true);
                }}
                className={`px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1A1714] text-[#F5F1EA] border-[#1A1714]'
                    : 'bg-transparent text-[#5C554C] border-[#1A1714]/15 hover:border-[#1A1714]/45 hover:text-[#1A1714]'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Search, Gemstone, Type & Sort Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-[#1A1714]/12 items-center">
          {/* Search input */}
          <div className="md:col-span-4 relative">
            <Search
              className="w-4 h-4 text-[#5C554C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
              placeholder="Search name, ID, gemstone, or metal..."
              aria-label="Search the jewellery archive"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FAF7F1] border border-[#1A1714]/16 text-sm text-[#1A1714] placeholder:text-[#7A7267] focus:border-[#7A5E36] focus:outline-none transition-colors"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, search: '' })}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C554C] hover:text-[#1A1714]"
                aria-label="Clear search text"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Gemstone filter */}
          <div className="md:col-span-3">
            <label className="sr-only" htmlFor="filter-gemstone">
              Filter by gemstone
            </label>
            <select
              id="filter-gemstone"
              value={filters.gemstone}
              onChange={(e) => onChangeFilters({ ...filters, gemstone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F1] border border-[#1A1714]/16 text-sm text-[#1A1714] focus:border-[#7A5E36] focus:outline-none transition-colors"
            >
              <option value="All">All Gemstones</option>
              {ARCHIVE_GEMSTONES.map((gem) => (
                <option key={gem} value={gem}>
                  {gem}
                </option>
              ))}
            </select>
          </div>

          {/* Jewellery type filter */}
          <div className="md:col-span-3">
            <label className="sr-only" htmlFor="filter-type">
              Filter by jewellery type
            </label>
            <select
              id="filter-type"
              value={filters.type}
              onChange={(e) => onChangeFilters({ ...filters, type: e.target.value })}
              className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F1] border border-[#1A1714]/16 text-sm text-[#1A1714] focus:border-[#7A5E36] focus:outline-none transition-colors"
            >
              <option value="All">All Jewellery Types</option>
              {ARCHIVE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Sort dropdown */}
          <div className="md:col-span-2 relative">
            <label className="sr-only" htmlFor="archive-sort">
              Sort archive
            </label>
            <div className="relative">
              <ArrowUpDown
                className="w-3.5 h-3.5 text-[#5C554C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="archive-sort"
                value={filters.sortBy}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    sortBy: e.target.value as ArchiveFilterState['sortBy'],
                  })
                }
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#FAF7F1] border border-[#1A1714]/16 text-sm text-[#1A1714] focus:border-[#7A5E36] focus:outline-none transition-colors"
              >
                <option value="default">Archive Order</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
                <option value="category">By Category</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results summary & Clear button */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 text-xs text-[#5C554C]">
          <p className="tabular-nums">
            Showing <strong className="text-[#1A1714] font-medium">{visibleItems.length}</strong> of{' '}
            <strong className="text-[#1A1714] font-medium">{filteredItems.length}</strong> matching
            entries
            {filteredItems.length !== ARCHIVE_ITEMS.length &&
              ` (filtered from ${ARCHIVE_ITEMS.length} total)`}
          </p>

          <div className="flex items-center gap-5">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onClearFilters}
                className="text-[11px] tracking-[0.16em] uppercase text-[#7A5E36] border-b border-[#7A5E36] pb-0.5 hover:text-[#1A1714] hover:border-[#1A1714] transition-colors"
              >
                Clear All Filters
              </button>
            )}
            {filteredItems.length > 24 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="text-[11px] tracking-[0.16em] uppercase text-[#1A1714] border-b border-[#1A1714]/40 pb-0.5 hover:border-[#1A1714] transition-colors"
              >
                {showAll ? 'Show First 24' : `Show All ${filteredItems.length}`}
              </button>
            )}
          </div>
        </div>

        {/* Archive Grid */}
        {visibleItems.length === 0 ? (
          <div className="py-24 px-6 text-center rounded-3xl border border-[#1A1714]/10 bg-[#FAF7F1]">
            <p className="font-serif text-3xl text-[#1A1714]">No matching objects found</p>
            <p className="text-sm text-[#5C554C] mt-2">
              Try relaxing your search query or clearing active gemstone and category filters.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 px-7 py-2.5 rounded-full border border-[#1A1714] text-[11px] tracking-[0.2em] uppercase text-[#1A1714] hover:bg-[#1A1714] hover:text-[#F5F1EA] transition-colors"
            >
              Reset Archive Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10 pt-2">
            {visibleItems.map((item, idx) => {
              const photo = item.photoKey ? MEDIA_MANIFEST[item.photoKey] : MEDIA_MANIFEST.heroRing;
              const zoomScale = item.featured ? 1.0 : 1.06 + (item.plateVariant % 4) * 0.06;
              const cardMask =
                idx % 3 === 0 ? 'flow-soft' : idx % 3 === 1 ? 'flow-soft-alt' : 'flow-arch';
              return (
                <article key={item.id} className="group flex flex-col cinema-float">
                  <button
                    type="button"
                    onClick={() => onSelectObject(item)}
                    className="text-left flex flex-col h-full focus-visible:outline-[#7A5E36]"
                  >
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        openZoom({
                          src: photo.src,
                          alt: `${item.name} — ${photo.alt}`,
                          title: item.name,
                          subtitle: `${item.id} · ${item.gemstone} · ${item.metal}`,
                          objectPosition: item.photoFocal || '50% 50%',
                          actionLabel: 'Full Accession',
                          onAction: () => onSelectObject(item),
                        });
                      }}
                      className={`relative aspect-[4/4.3] w-full overflow-hidden bg-[#0B0A09] sheen-sweep transition-all duration-700 group-hover:-translate-y-1.5 cursor-zoom-in ${cardMask}`}
                      style={{ boxShadow: '0 22px 44px -26px rgba(26,23,20,0.48)' }}
                    >
                      <img
                        src={photo.src}
                        alt={`${item.name} — ${photo.alt}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        style={{
                          objectPosition: item.photoFocal || '50% 50%',
                          transform: `scale(${zoomScale})`,
                          transformOrigin: item.photoFocal || '50% 50%',
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.18]"
                      />
                      <span className="pointer-events-none absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#0B0A09]/65 text-[#F4EFE6] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/48 via-transparent to-transparent opacity-55 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Clean unboxed metadata (zero pill clutter) */}
                    <div className="pt-3.5 flex flex-col flex-1 border-b border-[#1A1714]/12 pb-4 group-hover:border-[#7A5E36] transition-colors">
                      <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase text-[#5C554C]">
                        <span className="tabular-nums-mono">{item.id}</span>
                        <span>{item.category}</span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-[22px] text-[#1A1714] mt-1.5 leading-tight group-hover:text-[#7A5E36] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#5C554C] mt-1.5">
                        {item.gemstone} · {item.metal}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom load-all button when truncated */}
        {!showAll && filteredItems.length > 24 && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-3 px-9 py-3.5 rounded-full border border-[#1A1714] text-[#1A1714] text-[11px] tracking-[0.22em] uppercase hover:bg-[#1A1714] hover:text-[#F5F1EA] transition-colors"
            >
              <span>Load Complete Catalogue ({filteredItems.length} Objects)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
