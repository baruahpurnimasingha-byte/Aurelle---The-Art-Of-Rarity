import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ZoomIn } from 'lucide-react';
import { CINEMA_REEL_KEYS, MEDIA_MANIFEST } from '../data/manifest';
import { prefersReducedMotion } from '../lib/webgl';
import { useMicroZoom } from './MicroZoomLightbox';

gsap.registerPlugin(ScrollTrigger);

interface CinemaScrollReelProps {
  onSelectArchiveId?: (id: string) => void;
}

export function CinemaScrollReel({ onSelectArchiveId }: CinemaScrollReelProps) {
  const { openZoom } = useMicroZoom();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lastIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reduced) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(2600, getScrollAmount() * 1.1)}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          onUpdate: (self) => {
            const idx = Math.min(
              CINEMA_REEL_KEYS.length - 1,
              Math.max(0, Math.round(self.progress * (CINEMA_REEL_KEYS.length - 1)))
            );
            if (idx !== lastIdxRef.current) {
              lastIdxRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });

      // Individual flowing depth animations for every slide image inside the reel
      const slides = track.querySelectorAll<HTMLElement>('.reel-slide');
      slides.forEach((slide, i) => {
        const media = slide.querySelector<HTMLElement>('.reel-media');
        const img = slide.querySelector<HTMLElement>('.reel-img');
        const caption = slide.querySelector<HTMLElement>('.reel-caption');

        if (media) {
          gsap.fromTo(
            media,
            {
              y: i % 2 === 0 ? 28 : -22,
              rotate: i % 2 === 0 ? -1.4 : 1.4,
              scale: 0.94,
              force3D: true,
            },
            {
              y: i % 2 === 0 ? -20 : 24,
              rotate: i % 2 === 0 ? 1.1 : -1.1,
              scale: 1.03,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: slide,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: 0.65,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, xPercent: -4, force3D: true },
            {
              scale: 1.02,
              xPercent: 4,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: slide,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: 0.65,
              },
            }
          );
        }

        if (caption) {
          gsap.fromTo(
            caption,
            { opacity: 0.28, y: 16, force3D: true },
            {
              opacity: 1,
              y: 0,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: slide,
                containerAnimation: tween,
                start: 'left 85%',
                end: 'center center',
                scrub: 0.55,
              },
            }
          );
        }
      });
    }, section);

    // Ensure accurate pin dimensions once initial images finish decoding
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 320);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [reduced]);

  const current = CINEMA_REEL_KEYS[activeIndex] || CINEMA_REEL_KEYS[0];

  return (
    <section
      ref={sectionRef}
      id="reel"
      aria-label="Cinematic panning gallery of signature jewellery"
      className="relative w-full min-h-screen bg-[#070708] text-[#EDE7DC] overflow-hidden flex flex-col justify-between"
    >
      {/* Ambient shifting gemstone glow (opacity crossfade only for smooth scrolling) */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse 58% 60% at 50% 50%, ${current.accent}24 0%, rgba(7,7,8,0.0) 70%)`,
        }}
      />

      {/* Minimal top strip */}
      <div className="relative z-10 w-full px-6 md:px-14 pt-24 md:pt-28 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#C7A972]/80">
            Cinematic Pan
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] font-light tracking-[-0.02em] mt-2">
            Gallery in Motion
          </h2>
        </div>

        <div className="text-right shrink-0">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#EDE7DC]/55">
            {String(activeIndex + 1).padStart(2, '0')} / {String(CINEMA_REEL_KEYS.length).padStart(2, '0')}
          </p>
          <p className="hidden sm:block font-serif italic text-[17px] text-[#EDE7DC]/80 mt-1 transition-opacity duration-500">
            {current.title}
          </p>
        </div>
      </div>

      {/* Horizontal panning track */}
      <div
        className={`relative z-10 flex-1 flex items-center py-8 ${
          reduced ? 'overflow-x-auto snap-x snap-mandatory px-6 md:px-14' : 'overflow-visible'
        }`}
      >
        <div
          ref={trackRef}
          className="smooth-gpu flex items-center gap-10 md:gap-16 pl-[8vw] pr-[12vw]"
        >
          {CINEMA_REEL_KEYS.map((item, idx) => {
            const media = MEDIA_MANIFEST[item.key];
            const isTall = idx % 3 === 1;
            const isWide = idx % 3 === 2;
            const sizeClasses = isTall
              ? 'w-[70vw] sm:w-[44vw] md:w-[30vw] lg:w-[25vw] h-[54vh] md:h-[60vh]'
              : isWide
              ? 'w-[78vw] sm:w-[54vw] md:w-[40vw] lg:w-[34vw] h-[44vh] md:h-[50vh]'
              : 'w-[72vw] sm:w-[48vw] md:w-[34vw] lg:w-[28vw] h-[48vh] md:h-[54vh]';

            return (
              <article
                key={item.key}
                className="reel-slide shrink-0 flex flex-col items-center justify-center snap-center group"
              >
                <button
                  type="button"
                  onClick={() =>
                    openZoom({
                      src: media.src,
                      alt: media.alt,
                      title: item.title,
                      subtitle: `${item.category} · ${item.subtitle}`,
                      objectPosition: media.defaultFocal || '50% 50%',
                      actionLabel: 'Full Accession',
                      onAction: onSelectArchiveId ? () => onSelectArchiveId(item.archiveId) : undefined,
                    })
                  }
                  className="relative block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C7A972]/60 cursor-zoom-in rounded-[2.5rem]"
                  aria-label={`Micro zoom ${item.title}`}
                >
                  <div
                    className={`reel-media smooth-gpu relative overflow-hidden ${sizeClasses} ${item.mask}`}
                    style={{
                      boxShadow: `0 40px 90px -30px rgba(0,0,0,0.85), 0 0 65px -25px ${item.accent}45`,
                    }}
                  >
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="reel-img smooth-gpu w-full h-full object-cover"
                      style={{ objectPosition: media.defaultFocal || '50% 50%' }}
                      loading={idx < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 50%, transparent 56%, rgba(7,7,8,0.42) 100%)',
                      }}
                    />
                    <span className="pointer-events-none absolute bottom-4 right-5 w-9 h-9 rounded-full bg-[#0B0A09]/65 text-[#F4EFE6] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <div className="reel-caption smooth-gpu mt-6 text-center px-2">
                  <p className="font-mono text-[9.5px] tracking-[0.26em] uppercase text-[#C7A972]/75">
                    {String(idx + 1).padStart(2, '0')} · {item.category}
                  </p>
                  <h3 className="font-serif text-[26px] md:text-[30px] font-light tracking-[-0.015em] leading-[1.08] text-[#EDE7DC] mt-1">
                    {item.title}
                  </h3>
                  <p className="font-serif italic text-[14px] text-[#EDE7DC]/58 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Subtle cinematic progress filament */}
      <div className="relative z-10 w-full px-6 md:px-14 pb-10 flex items-center justify-between gap-6">
        <span className="font-mono text-[9.5px] tracking-[0.24em] uppercase text-[#EDE7DC]/45">
          Scroll to pan across pieces
        </span>
        <div className="flex-1 max-w-md h-[2px] rounded-full bg-[#EDE7DC]/12 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[#C7A972]/80 transition-[width] duration-300"
            style={{
              width: `${((activeIndex + 1) / CINEMA_REEL_KEYS.length) * 100}%`,
            }}
          />
        </div>
        <span className="hidden sm:inline font-mono text-[9.5px] tracking-[0.24em] uppercase text-[#EDE7DC]/45">
          Click any piece for micro zoom
        </span>
      </div>
    </section>
  );
}
