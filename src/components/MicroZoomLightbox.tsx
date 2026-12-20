import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, Search, ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../lib/sound';

export interface MicroZoomTarget {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  objectPosition?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface MicroZoomContextValue {
  openZoom: (target: MicroZoomTarget) => void;
  closeZoom: () => void;
}

const MicroZoomContext = createContext<MicroZoomContextValue>({
  openZoom: () => {},
  closeZoom: () => {},
});

export function useMicroZoom() {
  return useContext(MicroZoomContext);
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

export const MicroZoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [target, setTarget] = useState<MicroZoomTarget | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [loupeMode, setLoupeMode] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50, visible: false });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0, moved: false });
  const pinchRef = useRef<{ active: boolean; startDist: number; startZoom: number }>({
    active: false,
    startDist: 0,
    startZoom: 1,
  });

  const clampPan = useCallback((nx: number, ny: number, z: number) => {
    const stage = stageRef.current;
    if (!stage || z <= 1) return { x: 0, y: 0 };
    const maxX = ((z - 1) * stage.clientWidth) / 2;
    const maxY = ((z - 1) * stage.clientHeight) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    };
  }, []);

  const openZoom = useCallback((next: MicroZoomTarget) => {
    soundEngine.playZoomIn();
    setTarget(next);
    setZoom(1.0);
    setPan({ x: 0, y: 0 });
    setLoupeMode(false);
    setLoupePos({ x: 50, y: 50, visible: false });
    // Gently glide into macro zoom right after opening for effortless cinema feel
    window.setTimeout(() => {
      setZoom((z) => (z === 1 ? 1.35 : z));
    }, 60);
  }, []);

  const closeZoom = useCallback(() => {
    setTarget(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLoupeMode(false);
  }, []);

  const adjustZoom = useCallback(
    (delta: number) => {
      setZoom((prev) => {
        const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number((prev + delta).toFixed(2))));
        setPan((p) => clampPan(p.x, p.y, next));
        return next;
      });
    },
    [clampPan]
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setLoupeMode(false);
  }, []);

  useEffect(() => {
    if (!target) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeZoom();
      if (e.key === '+' || e.key === '=') adjustZoom(0.75);
      if (e.key === '-') adjustZoom(-0.75);
      if (e.key === '0') resetView();
      if (e.key.toLowerCase() === 'l') setLoupeMode((m) => !m);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [target, closeZoom, adjustZoom, resetView]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 0.45 : -0.45;
    adjustZoom(factor);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (loupeMode) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const stage = stageRef.current;
    if (stage && loupeMode) {
      const rect = stage.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      setLoupePos({
        x: Math.max(0, Math.min(100, px)),
        y: Math.max(0, Math.min(100, py)),
        visible: true,
      });
      return;
    }

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    setPan(clampPan(dragRef.current.originX + dx, dragRef.current.originY + dy, zoom));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleDoubleClick = () => {
    if (loupeMode) {
      setLoupeMode(false);
      return;
    }
    setZoom((prev) => {
      const next = prev < 2.2 ? 3.2 : prev < 4.5 ? 5.2 : 1;
      if (next === 1) setPan({ x: 0, y: 0 });
      soundEngine.playTouchSparkle();
      return next;
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchRef.current = {
        active: true,
        startDist: Math.hypot(dx, dy),
        startZoom: zoom,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (pinchRef.current.active && e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / Math.max(1, pinchRef.current.startDist);
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, pinchRef.current.startZoom * ratio));
      setZoom(Number(next.toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
    }
  };

  const handleTouchEnd = () => {
    pinchRef.current.active = false;
  };

  return (
    <MicroZoomContext.Provider value={{ openZoom, closeZoom }}>
      {children}

      {target && (
        <div
          className="fixed inset-0 z-[70] bg-[#070606]/96 text-[#F4EFE6] flex flex-col justify-between animate-photo-crossfade select-none"
          role="dialog"
          aria-modal="true"
          aria-label={`Micro zoom view: ${target.title || target.alt}`}
        >
          {/* Minimal Top Header */}
          <div className="relative z-20 flex items-center justify-between gap-4 px-5 sm:px-10 py-4 sm:py-5">
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#C7A972]">
                Micro Inspection · {Math.round(zoom * 100)}%
              </p>
              {target.title && (
                <h2 className="font-serif font-light text-xl sm:text-2xl text-[#F4EFE6] truncate">
                  {target.title}
                </h2>
              )}
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setLoupeMode((m) => !m)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[10px] tracking-[0.18em] uppercase rounded-full transition-colors ${
                  loupeMode
                    ? 'bg-[#C7A972] text-[#0B0A09]'
                    : 'bg-[#F4EFE6]/10 text-[#F4EFE6] hover:bg-[#F4EFE6]/18'
                }`}
                aria-label="Toggle optical loupe magnifying lens"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{loupeMode ? 'Loupe On' : 'Loupe'}</span>
              </button>

              <button
                type="button"
                onClick={closeZoom}
                className="w-10 h-10 rounded-full bg-[#F4EFE6]/10 hover:bg-[#F4EFE6]/20 inline-flex items-center justify-center text-[#F4EFE6] transition-colors"
                aria-label="Close micro zoom view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Micro-Zoom Image Stage */}
          <div
            ref={stageRef}
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={() => {
              handlePointerUp();
              setLoupePos((p) => ({ ...p, visible: false }));
            }}
            onDoubleClick={handleDoubleClick}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`relative flex-1 overflow-hidden flex items-center justify-center touch-none mx-3 sm:mx-8 flow-soft ${
              loupeMode
                ? 'cursor-crosshair'
                : zoom > 1
                ? isDragging
                  ? 'cursor-grabbing'
                  : 'cursor-grab'
                : 'cursor-zoom-in'
            }`}
          >
            <img
              src={target.src}
              alt={target.alt}
              draggable={false}
              referrerPolicy="no-referrer"
              style={{
                objectPosition: target.objectPosition || '50% 50%',
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: isDragging
                  ? 'none'
                  : 'transform 0.48s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="max-w-full max-h-full object-contain will-change-transform pointer-events-none"
            />

            {/* Optional Optical Micro Loupe Lens (4.8× magnification following cursor/touch) */}
            {loupeMode && loupePos.visible && (
              <div
                className="pointer-events-none absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#C7A972]/80 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85),inset_0_0_24px_rgba(199,169,114,0.22)]"
                style={{
                  left: `${loupePos.x}%`,
                  top: `${loupePos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  backgroundImage: `url("${target.src}")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '480%',
                  backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full border border-[#C7A972]/50" />
                </div>
              </div>
            )}
          </div>

          {/* Minimal Bottom Micro-Zoom Controls */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-10 py-4 sm:py-5">
            <div className="hidden md:block min-w-0">
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#A8A095]">
                Scroll, pinch, or double-tap to reach 600% micro view · Drag to pan
              </p>
              {target.subtitle && (
                <p className="font-serif italic text-sm text-[#E8E2D8]/80 mt-0.5 truncate">
                  {target.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 mx-auto md:mx-0 bg-[#161311]/90 px-4 py-2 rounded-full">
              <button
                type="button"
                onClick={() => adjustZoom(-0.75)}
                className="p-1.5 text-[#F4EFE6]/85 hover:text-[#C7A972] transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <input
                type="range"
                min={MIN_ZOOM}
                max={MAX_ZOOM}
                step={0.05}
                value={zoom}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setZoom(val);
                  setPan((p) => clampPan(p.x, p.y, val));
                }}
                aria-label="Micro zoom level"
                className="w-24 sm:w-36 accent-[#C7A972] cursor-pointer"
              />
              <button
                type="button"
                onClick={() => adjustZoom(0.75)}
                className="p-1.5 text-[#F4EFE6]/85 hover:text-[#C7A972] transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <span className="tabular-nums-mono text-[10px] text-[#C7A972] w-10 text-right">
                {zoom.toFixed(1)}×
              </span>
              <button
                type="button"
                onClick={resetView}
                className="p-1.5 text-[#A8A095] hover:text-[#F4EFE6] transition-colors"
                aria-label="Reset zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {target.onAction && target.actionLabel ? (
              <button
                type="button"
                onClick={() => {
                  const fn = target.onAction;
                  closeZoom();
                  fn?.();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C7A972] text-[#0B0A09] text-[10px] tracking-[0.2em] uppercase font-medium hover:bg-[#F4EFE6] transition-colors shrink-0"
              >
                <span>{target.actionLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="hidden md:block w-20" />
            )}
          </div>
        </div>
      )}
    </MicroZoomContext.Provider>
  );
};
