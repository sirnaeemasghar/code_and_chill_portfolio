import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SHELF_COMPONENTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_CARDS = SHELF_COMPONENTS.length + 1; // 6 components + 1 catalogue card

export function ComponentsShelf() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const stRef = useRef<ScrollTrigger | null>(null);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);
  const isDraggingRef = useRef(false);

  // Sync video playback with active card
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeIndex) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIndex]);

  // GSAP ScrollTrigger pin on desktop: continuously drive groupRef.scrollLeft
  useEffect(() => {
    const section = sectionRef.current;
    const group = groupRef.current;
    if (!section || !group) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      stRef.current = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(900, group.scrollWidth - group.clientWidth)}`,
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const maxScroll = Math.max(0, group.scrollWidth - group.clientWidth);
          group.scrollLeft = p * maxScroll;

          const idx = Math.min(
            TOTAL_CARDS - 1,
            Math.max(0, Math.round(p * (TOTAL_CARDS - 1)))
          );
          setActiveIndex(idx);
        },
      });
    });

    return () => {
      stRef.current = null;
      mm.revert();
    };
  }, []);

  const goToCard = (idx: number) => {
    const clamped = Math.min(TOTAL_CARDS - 1, Math.max(0, idx));
    setActiveIndex(clamped);
    const p = clamped / (TOTAL_CARDS - 1);
    setProgress(p);

    const group = groupRef.current;
    if (stRef.current && window.innerWidth >= 1024) {
      const targetScroll =
        stRef.current.start + p * (stRef.current.end - stRef.current.start);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else if (group) {
      const maxScroll = Math.max(0, group.scrollWidth - group.clientWidth);
      group.scrollTo({ left: p * maxScroll, behavior: 'smooth' });
    }
  };

  // Mobile/touch drag support
  const handlePointerDown = (e: React.PointerEvent) => {
    if (window.innerWidth >= 1024) return;
    const group = groupRef.current;
    if (!group) return;
    isDraggingRef.current = true;
    dragStartX.current = e.clientX;
    dragStartScroll.current = group.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const group = groupRef.current;
    if (!group) return;
    const dx = e.clientX - dragStartX.current;
    group.scrollLeft = dragStartScroll.current - dx;
    const maxScroll = Math.max(1, group.scrollWidth - group.clientWidth);
    const p = Math.min(1, Math.max(0, group.scrollLeft / maxScroll));
    setProgress(p);
    setActiveIndex(Math.min(TOTAL_CARDS - 1, Math.max(0, Math.round(p * (TOTAL_CARDS - 1)))));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const displayCounter = Math.min(activeIndex + 1, SHELF_COMPONENTS.length);

  return (
    <section
      id="components"
      ref={sectionRef}
      className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-[#050505] py-16 lg:py-0 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto h-full flex flex-col lg:flex-row items-stretch lg:items-center gap-10 lg:gap-14">
        {/* Left Info Column */}
        <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 flex flex-col gap-4 z-20">
          <div className="bg-white/[0.05] p-[1.125rem] border-t-2 border-white/80">
            <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)] mb-2">
              Components
            </p>
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-white leading-snug mb-3">
              Interface parts that behave under pressure.
            </h2>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              6 components, 66.1 KB in total, every one of them plain HTML, CSS
              and JavaScript with no framework and no build step.
            </p>
          </div>

          <div className="bg-white/[0.05] p-[1.125rem] flex flex-col gap-3">
            <a
              href="https://github.com/sirnaeemasghar"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs font-semibold uppercase tracking-wider transition-colors duration-300"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://wa.me/923176344293?text=Hey%20Naeem%2C%20I%20saw%20your%20components%20shelf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-white/20 hover:border-[var(--accent)] text-xs font-semibold uppercase tracking-wider text-white hover:text-[var(--accent)] transition-colors duration-300"
            >
              Message me
            </a>
          </div>
        </div>

        {/* Right Interactive Shelf */}
        <div className="flex-1 flex flex-col justify-center min-w-0 h-full">
          {/* Continuous scrollLeft container */}
          <div
            ref={groupRef}
            role="group"
            aria-label="Components for sale"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full overflow-x-hidden flex items-start gap-4 py-6 select-none"
          >
            {/* Leading spacer so first card sits cleanly */}
            <div className="shrink-0 w-2 lg:w-8" aria-hidden="true" />

            {SHELF_COMPONENTS.map((comp, idx) => {
              const dist = Math.abs(idx - activeIndex);
              const isActive = dist === 0;
              const scaleOpacity =
                dist === 0
                  ? 'scale-100 opacity-100 border-2 border-[var(--accent)]/55 shadow-2xl'
                  : dist === 1
                    ? 'scale-90 opacity-50 border border-white/10 hover:opacity-75'
                    : 'scale-[0.81] opacity-25 border border-white/10 hover:opacity-50';

              return (
                <div
                  key={comp.slug}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    if (isActive) {
                      window.open(comp.url, '_blank', 'noopener,noreferrer');
                    } else {
                      goToCard(idx);
                    }
                  }}
                  className={`relative shrink-0 w-[260px] rounded-2xl overflow-hidden bg-[#0d0d0f] origin-top transition-[scale,opacity] duration-[320ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] cursor-pointer ${scaleOpacity}`}
                >
                  {/* 9:16 Video / Poster */}
                  <div className="relative aspect-[9/16] max-h-[380px] w-full bg-black overflow-hidden">
                    <video
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={comp.video}
                      poster={comp.poster}
                      muted
                      loop
                      playsInline
                      preload="none"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#ff5c3d] text-[#161616] font-mono text-[10px] font-bold uppercase tracking-wider">
                      Reel
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-xs text-white">
                      {comp.price}
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="p-4 bg-[#0a0a0c]">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-base font-bold text-white">
                        {comp.name}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                    </div>
                    <p className="text-xs text-gray-300 mb-2">{comp.tagline}</p>
                    <p className="font-mono text-[10px] text-gray-500">
                      {comp.meta}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* 7th Card: Full Catalogue Promo Card */}
            {(() => {
              const idx = SHELF_COMPONENTS.length;
              const dist = Math.abs(idx - activeIndex);
              const isActive = dist === 0;
              const scaleOpacity =
                dist === 0
                  ? 'scale-100 opacity-100 border-2 border-[var(--accent)]/55 shadow-2xl'
                  : dist === 1
                    ? 'scale-90 opacity-50 border border-white/10 hover:opacity-75'
                    : 'scale-[0.81] opacity-25 border border-white/10 hover:opacity-50';

              return (
                <div
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    if (isActive) {
                      window.open('https://github.com/sirnaeemasghar', '_blank', 'noopener,noreferrer');
                    } else {
                      goToCard(idx);
                    }
                  }}
                  className={`relative shrink-0 w-[260px] rounded-2xl overflow-hidden origin-top transition-[scale,opacity] duration-[320ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] cursor-pointer ${scaleOpacity}`}
                  style={{
                    background:
                      'linear-gradient(160deg, #e8e4dc 0%, #cfc7b6 38%, #7b6f8f 72%, #2b2440 100%)',
                  }}
                >
                  {/* 34px Grid Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.18] pointer-events-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgb(5,5,5) 1px, transparent 1px), linear-gradient(to bottom, rgb(5,5,5) 1px, transparent 1px)',
                      backgroundSize: '34px 34px',
                    }}
                  />

                  <div className="relative z-10 h-[476px] p-6 flex flex-col justify-between text-[#050505]">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-full bg-[#050505]/10 font-mono text-[10px] font-bold uppercase tracking-wider mb-4">
                        from $3
                      </span>
                      <h3 className="text-2xl font-black tracking-tight leading-tight mb-2">
                        Everything else
                      </h3>
                      <p className="text-xs font-medium text-[#050505]/80">
                        The full catalogue: All components &amp; templates
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#050505]/80 leading-relaxed mb-5">
                        every component and template in the shop · free updates ·
                        14-day refund
                      </p>
                      <a
                        href="https://github.com/sirnaeemasghar"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-between w-full px-4 py-3 rounded-full bg-[#050505] text-[#e8e4dc] text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
                      >
                        <span>GitHub Profile</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Trailing spacer */}
            <div className="shrink-0 w-12 lg:w-32" aria-hidden="true" />
          </div>

          {/* Shelf Controls & Scroll Telemetry */}
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* 6 Pagination Dashes */}
              <div className="flex items-center gap-2">
                {SHELF_COMPONENTS.map((comp, idx) => (
                  <button
                    key={comp.slug}
                    type="button"
                    aria-label={`Go to ${comp.name}`}
                    onClick={() => goToCard(idx)}
                    className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === idx
                        ? 'w-8 bg-[var(--accent)]'
                        : 'w-4 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <span className="font-mono text-xs text-[#ff5c3d]">
                <span className="hidden lg:inline">↓ Scroll to spin the shelf</span>
                <span className="lg:hidden">→ Drag to spin the shelf</span>
              </span>

              <span className="font-mono text-xs text-gray-400">
                {displayCounter} / {SHELF_COMPONENTS.length}
              </span>
            </div>

            {/* Bottom Scroll Progress Bar */}
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-widest text-gray-500">
              <span>SCROLL = SHELF</span>
              <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[var(--accent)] origin-left w-full"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
              <span>P {progress.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
