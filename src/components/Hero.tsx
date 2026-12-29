import { useEffect, useRef, useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import heroCenterImg from '../assets/hero_center.png';

interface HeroProps {
  replayKey?: number;
}

interface MosaicTile {
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scatterX: number;
  scatterY: number;
  size: number;
  color: string;
  alpha: number;
  isDust?: boolean;
  dustPhase?: number;
}

const SPLASH_LETTERS = ['N', 'A', 'E', 'E', 'M'];
const MORPH_STEPS = [
  'NAEEM',
  'PAEEM',
  'POEEM',
  'POREM',
  'PORTM',
  'PORTFO',
  'PORTFOL',
  'PORTFOLI',
  'PORTFOLIO',
];

export function Hero({ replayKey = 0 }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'ball' | 'letters' | 'morph' | 'split'>('ball');
  const [morphIndex, setMorphIndex] = useState(0);
  const [canvasState, setCanvasState] = useState<'idle' | 'gathering' | 'formed' | 'scattering' | 'gone'>('idle');

  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const canvasStateRef = useRef(canvasState);
  canvasStateRef.current = canvasState;
  const scrollProgressRef = useRef(0);
  const introDoneRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('split');
      setMorphIndex(MORPH_STEPS.length - 1);
      setCanvasState('formed');
      return;
    }

    setPhase('ball');
    setMorphIndex(0);
    setCanvasState('idle');
    introDoneRef.current = false;

    const timers: number[] = [];
    // 1. Bouncing ball -> letters drop
    timers.push(window.setTimeout(() => setPhase('letters'), 1300));
    // 2. Letters -> morph NAEEM to PORTFOLIO
    timers.push(window.setTimeout(() => setPhase('morph'), 2500));

    MORPH_STEPS.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => setMorphIndex(idx), 2550 + idx * 115)
      );
    });

    // 3. Slide down to 74%, split PORT | FOLIO, and gather mosaic portrait
    timers.push(
      window.setTimeout(() => {
        setPhase('split');
        setCanvasState('gathering');
      }, 3750)
    );

    timers.push(
      window.setTimeout(() => {
        introDoneRef.current = true;
        const threshold = Math.round(0.7 * window.innerHeight);
        const y = window.scrollY;
        scrollProgressRef.current = Math.min(1, Math.max(0, y / Math.max(1, threshold)));
        if (y <= 0) setCanvasState('formed');
        else if (y < threshold) setCanvasState('scattering');
        else setCanvasState('gone');
      }, 5400)
    );

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [replayKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let destroyed = false;
    const pointer = { x: -9999, y: -9999, active: false };

    const portraitImg = new Image();
    let tiles: MosaicTile[] = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const buildMosaic = () => {
      if (!portraitImg.complete || portraitImg.naturalWidth === 0) return;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(320, rect.width);
      const height = Math.max(480, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const off = document.createElement('canvas');
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      // Eight times the samples per unit area, with proportional tile sizes and gaps.
      const scale = 1 / Math.sqrt(8);
      const step = (width < 640 ? 3.5 : 4) * scale;
      const maxSize = step - 0.6 * scale;
      const drawHeight = Math.min(height * 0.86, width * 1.08);
      const drawWidth = (portraitImg.naturalWidth / portraitImg.naturalHeight) * drawHeight;
      const offsetX = (width - drawWidth) / 2;
      const offsetY = Math.max(24, (height - drawHeight) * 0.22);

      const cols = Math.floor(drawWidth / step);
      const rows = Math.floor(drawHeight / step);
      off.width = Math.max(1, cols);
      off.height = Math.max(1, rows);
      offCtx.drawImage(portraitImg, 0, 0, off.width, off.height);
      const imgData = offCtx.getImageData(0, 0, off.width, off.height).data;

      const nextTiles: MosaicTile[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4;
          const R = imgData[i];
          const G = imgData[i + 1];
          const B = imgData[i + 2];
          const A = imgData[i + 3];
          const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
          if (A < 25 || lum < 0.05) continue;

          const tx = offsetX + c * step;
          const ty = offsetY + r * step;

          // High-detail cool silver / slate-blue / crisp white mosaic palette
          const tint = (r * 13 + c * 7) % 6;
          let cr = Math.round(135 + lum * 120);
          let cg = Math.round(142 + lum * 113);
          let cb = Math.round(158 + lum * 97);
          if (tint === 1) {
            cb = Math.min(255, cb + 22);
          } else if (tint === 2) {
            cr = Math.max(70, cr - 20);
            cg = Math.max(75, cg - 14);
          } else if (tint === 4) {
            cr = Math.min(255, cr + 10);
            cg = Math.min(255, cg + 10);
          }

          const size = Math.max(1.8 * scale, Math.min(maxSize, (0.5 + lum * 0.55) * maxSize));
          const spawnX = Math.random() * width;
          const spawnY = Math.random() * height;

          // Outward radial + chaotic scatter vector for scroll dispersion
          const cx = width / 2;
          const cy = offsetY + drawHeight * 0.45;
          const baseAngle = Math.atan2(ty - cy, tx - cx);
          const angle = baseAngle + (Math.random() - 0.5) * 1.45;
          const dist = 160 + Math.random() * Math.max(width, height) * 0.55;

          nextTiles.push({
            tx,
            ty,
            x: prefersReduced ? tx : spawnX,
            y: prefersReduced ? ty : spawnY,
            vx: 0,
            vy: 0,
            scatterX: Math.cos(angle) * dist,
            scatterY: Math.sin(angle) * dist,
            size,
            color: `rgb(${cr},${cg},${cb})`,
            alpha: Math.min(0.95, Math.max(0.2, lum * 0.96)),
          });
        }
      }

      // Sparse drifting pixel dust in outer field
      const dustCount = width < 640 ? 224 : 440;
      for (let d = 0; d < dustCount; d++) {
        const dx = Math.random() * width;
        const dy = Math.random() * height;
        nextTiles.push({
          tx: dx,
          ty: dy,
          x: dx,
          y: dy,
          vx: 0,
          vy: 0,
          scatterX: 0,
          scatterY: 0,
          size: Math.random() > 0.5 ? 3 : 2,
          color: 'rgb(205,212,224)',
          alpha: 0.18 + Math.random() * 0.25,
          isDust: true,
          dustPhase: Math.random() * Math.PI * 2,
        });
      }

      tiles = nextTiles;
    };

    const render = (time: number) => {
      if (destroyed) return;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      if (canvasStateRef.current !== 'idle') {
        const sp = scrollProgressRef.current;
        const easeSp = sp * sp * (3 - 2 * sp);
        const scatterFade = Math.max(0, 1 - sp * 1.15);
        const sizeScale = Math.max(0.45, 1 - sp * 0.5);

        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          if (t.isDust) {
            const driftX = Math.sin(time * 0.0008 + (t.dustPhase || 0)) * 8;
            const driftY = Math.cos(time * 0.0006 + (t.dustPhase || 0)) * 8;
            ctx.globalAlpha = t.alpha;
            ctx.fillStyle = t.color;
            ctx.fillRect(t.tx + driftX, t.ty + driftY, t.size, t.size);
            continue;
          }

          if (scatterFade <= 0.01) continue;

          const targetX = t.tx + t.scatterX * easeSp;
          const targetY = t.ty + t.scatterY * easeSp;

          if (!prefersReduced) {
            if (pointer.active && sp < 0.25) {
              const dx = t.x - pointer.x;
              const dy = t.y - pointer.y;
              const d2 = dx * dx + dy * dy;
              const radius = 90;
              if (d2 < radius * radius && d2 > 0.01) {
                const d = Math.sqrt(d2);
                const force = ((radius - d) / radius) * 5.2;
                t.vx += (dx / d) * force;
                t.vy += (dy / d) * force;
              }
            }

            if (sp > 0.005) {
              // Scroll-scrubbed dispersion tracks target immediately
              t.x += (targetX - t.x) * 0.35;
              t.y += (targetY - t.y) * 0.35;
              t.vx *= 0.5;
              t.vy *= 0.5;
            } else {
              t.vx += (targetX - t.x) * 0.09;
              t.vy += (targetY - t.y) * 0.09;
              t.vx *= 0.8;
              t.vy *= 0.8;
              t.x += t.vx;
              t.y += t.vy;
            }
          } else {
            t.x = targetX;
            t.y = targetY;
          }

          ctx.globalAlpha = t.alpha * scatterFade;
          ctx.fillStyle = t.color;
          const drawSize = t.size * sizeScale;
          ctx.fillRect(t.x, t.y, drawSize, drawSize);
        }
      }

      ctx.restore();
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    portraitImg.onload = () => {
      if (destroyed) return;
      buildMosaic();
      rafId = window.requestAnimationFrame(render);
    };
    portraitImg.src = heroCenterImg;

    const onResize = () => {
      buildMosaic();
      if (prefersReduced) render(0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const threshold = Math.round(0.7 * window.innerHeight);
      const y = window.scrollY;
      scrollProgressRef.current = Math.min(1, Math.max(0, y / Math.max(1, threshold)));
      if (!introDoneRef.current) return;
      if (y <= 0) setCanvasState('formed');
      else if (y < threshold) setCanvasState('scattering');
      else setCanvasState('gone');
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [replayKey]);

  const currentMorph = MORPH_STEPS[morphIndex] || 'PORTFOLIO';
  const isSplit = phase === 'split';

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        background: 'radial-gradient(circle, rgb(34, 34, 34) 0%, rgb(0, 0, 0) 80%)',
      }}
    >
      {/* Backdrop dim/blur overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* Bouncing Ball Splash (t = 0 to 1.3s) */}
      {phase === 'ball' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
        >
          <div
            className="absolute w-[340px] h-[340px] md:w-[582px] md:h-[582px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 70%)',
            }}
          />
          <span className="relative w-12 h-12 md:w-[54px] md:h-[54px] rounded-full bg-gray-200 animate-bounce shadow-2xl" />
        </div>
      )}

      {/* Portrait Mosaic Canvas */}
      <canvas
        ref={canvasRef}
        role="img"
        data-state={canvasState}
        aria-label="Portrait of Naeem Asghar rendered as interactive particles"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Hero Text & CTA Container */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none select-none flex flex-col items-center w-max transition-[top] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ top: isSplit ? '74%' : '50%' }}
      >
        {phase === 'letters' && (
          <h1 className="flex items-baseline text-[13vw] sm:text-[15vw] md:text-[10rem] lg:text-[14rem] font-black tracking-tighter drop-shadow-2xl leading-none uppercase">
            {SPLASH_LETTERS.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                className="inline-block will-change-transform text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 animate-enter-bottom-right"
                style={{ animationDelay: `${idx * 65}ms` }}
              >
                {ch}
              </span>
            ))}
          </h1>
        )}

        {phase === 'morph' && (
          <h1 className="flex items-baseline text-[13vw] sm:text-[15vw] md:text-[10rem] lg:text-[14rem] font-black tracking-tighter drop-shadow-2xl leading-none uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800">
            <span>{currentMorph}</span>
          </h1>
        )}

        {phase === 'split' && (
          <h1 className="flex items-baseline text-[13vw] sm:text-[15vw] md:text-[10rem] lg:text-[14rem] font-black tracking-tighter drop-shadow-2xl leading-none uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800">
            <span className="inline-block transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-x-3 sm:-translate-x-5 md:-translate-x-28">
              PORT
            </span>
            <span className="inline-block transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] translate-x-3 sm:translate-x-5 md:translate-x-28">
              FOLIO
            </span>
          </h1>
        )}

        {/* Subtitle */}
        <p
          className={`mt-4 md:mt-0 md:absolute md:-bottom-12 md:left-8 text-white text-sm sm:text-base md:text-2xl lg:text-4xl drop-shadow-md z-10 w-max transition-opacity duration-700 delay-200 ${
            isSplit ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="font-bold">MBBS Student</span>{' '}
          <span className="font-light italic text-gray-300">&amp; Developer</span>
        </p>

        {/* Contact CTAs */}
        <div
          className={`mt-4 md:mt-0 md:absolute md:-bottom-12 md:right-8 flex items-center gap-2 md:gap-4 pointer-events-auto z-10 w-max transition-opacity duration-700 delay-300 ${
            isSplit ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <a
            href="#contact"
            aria-label="Scroll to contact"
            className="group w-8 h-8 md:w-12 md:h-12 rounded-full backdrop-blur-md bg-black/20 border border-gray-400/30 hover:bg-white/10 flex items-center justify-center text-white transition-colors duration-300"
          >
            <ArrowDownLeft className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:rotate-45" />
          </a>
          <a
            href="#contact"
            className="px-5 py-2 md:px-7 md:py-3 rounded-full backdrop-blur-md bg-black/20 border border-gray-400/30 hover:bg-white/10 text-xs sm:text-sm md:text-base font-light italic text-white transition-colors duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
