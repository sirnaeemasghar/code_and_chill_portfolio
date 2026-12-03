import { useEffect, useRef, useState } from 'react';

const FONT_5X7: Record<string, string[]> = {
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
};

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
}

export function PlayableHeadline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // engaged: true once pointer enters/moves over the game or Play/Space is triggered
  const [engaged, setEngaged] = useState(false);
  const [launched, setLaunched] = useState(false);
  const [livesLeft, setLivesLeft] = useState(3);
  const [outcome, setOutcome] = useState<'none' | 'won' | 'over'>('none');

  const engagedRef = useRef(engaged);
  engagedRef.current = engaged;
  const launchedRef = useRef(launched);
  launchedRef.current = launched;
  const outcomeRef = useRef(outcome);
  outcomeRef.current = outcome;

  const paddleXRef = useRef(0.5);
  const resetSignalRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 1024;
    let height = 576;

    let bricks: Brick[] = [];
    let sparks: Spark[] = [];
    let lives = 3;
    let paddleW = 158;
    const paddleH = 10;
    let ballX = 512;
    let ballY = 480;
    let ballVX = 4.2;
    let ballVY = -4.6;

    const keys = { left: false, right: false };

    const buildBricks = () => {
      const lines = ['HELLO', 'WORLD'];
      const next: Brick[] = [];
      const maxChars = 5;
      const charCols = 5;
      const charGap = 2.4;
      const totalCols = maxChars * charCols + (maxChars - 1) * charGap;
      const unit = Math.max(6, Math.min(20, Math.floor((width * 0.82) / totalCols)));
      const gap = Math.max(2, unit * 0.22);
      const blockW = totalCols * unit;
      const startX = (width - blockW) / 2;
      const startY = Math.max(28, height * 0.09);
      const lineGap = unit * 9.0;

      lines.forEach((word, lineIdx) => {
        for (let ci = 0; ci < word.length; ci++) {
          const glyph = FONT_5X7[word[ci]];
          if (!glyph) continue;
          const gx = startX + ci * (charCols + charGap) * unit;
          const gy = startY + lineIdx * lineGap;
          for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 5; c++) {
              if (glyph[r][c] === '1') {
                next.push({
                  x: gx + c * unit,
                  y: gy + r * unit,
                  w: unit - gap,
                  h: unit - gap,
                  alive: true,
                });
              }
            }
          }
        }
      });

      bricks = next;
    };

    const resetRound = (fullReset: boolean) => {
      if (fullReset) {
        lives = 3;
        setLivesLeft(3);
        setOutcome('none');
        buildBricks();
      }
      ballX = paddleXRef.current * width;
      ballY = height - 41;
      const dir = Math.random() > 0.5 ? 1 : -1;
      ballVX = dir * Math.max(3.6, width * 0.0045);
      ballVY = -Math.max(4.0, height * 0.0085);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      paddleW = Math.max(96, Math.min(168, width * 0.155));
      buildBricks();
      resetRound(true);
    };

    resize();
    let lastResetSignal = resetSignalRef.current;

    const tick = () => {
      if (resetSignalRef.current !== lastResetSignal) {
        lastResetSignal = resetSignalRef.current;
        resetRound(true);
      }

      if (keys.left) {
        paddleXRef.current = Math.max(0.08, paddleXRef.current - 0.016);
      }
      if (keys.right) {
        paddleXRef.current = Math.min(0.92, paddleXRef.current + 0.016);
      }

      const px = paddleXRef.current * width - paddleW / 2;
      const py = height - 30;

      if (!launchedRef.current || outcomeRef.current !== 'none') {
        ballX = paddleXRef.current * width;
        ballY = py - 11;
      } else {
        ballX += ballVX;
        ballY += ballVY;

        if (ballX <= 7 || ballX >= width - 7) {
          ballVX *= -1;
          ballX = Math.max(7, Math.min(width - 7, ballX));
        }
        if (ballY <= 7) {
          ballVY = Math.abs(ballVY);
          ballY = 7;
        }

        // Paddle collision
        if (
          ballVY > 0 &&
          ballY + 7 >= py &&
          ballY - 7 <= py + paddleH &&
          ballX >= px - 4 &&
          ballX <= px + paddleW + 4
        ) {
          const hit = (ballX - (px + paddleW / 2)) / (paddleW / 2);
          ballVX = hit * Math.max(4.8, width * 0.006);
          ballVY = -Math.abs(ballVY);
          ballY = py - 7;
        }

          // Brick collision
          for (let i = 0; i < bricks.length; i++) {
            const b = bricks[i];
            if (!b.alive) continue;
            if (
              ballX + 6 >= b.x &&
              ballX - 6 <= b.x + b.w &&
              ballY + 6 >= b.y &&
              ballY - 6 <= b.y + b.h
            ) {
              b.alive = false;
              ballVY *= -1;
              for (let s = 0; s < 5; s++) {
                sparks.push({
                  x: b.x + b.w / 2,
                  y: b.y + b.h / 2,
                  vx: (Math.random() - 0.5) * 4.5,
                  vy: (Math.random() - 0.5) * 4.5,
                  size: Math.max(2, b.w * 0.28),
                  life: 1,
                });
              }
              break;
            }
          }

        if (bricks.every((b) => !b.alive)) {
          setLaunched(false);
          setOutcome('won');
        }

        if (ballY > height + 14) {
          lives -= 1;
          setLivesLeft(lives);
          setLaunched(false);
          if (lives <= 0) {
            setOutcome('over');
          } else {
            resetRound(false);
          }
        }
      }

      // Draw
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Bricks (dim ghost silhouette when broken)
      for (let i = 0; i < bricks.length; i++) {
        const b = bricks[i];
        ctx.fillStyle = b.alive ? '#e8e4dc' : 'rgba(232, 228, 220, 0.06)';
        ctx.fillRect(b.x, b.y, b.w, b.h);
      }

      // Brick-break micro-sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.055;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = '#e8e4dc';
        ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
      }
      ctx.globalAlpha = 1;

      // Pill-shaped paddle in #e8e4dc
      ctx.fillStyle = '#e8e4dc';
      ctx.beginPath();
      ctx.roundRect(px, py, paddleW, paddleH, paddleH / 2);
      ctx.fill();

      // Solid circle ball in #e8e4dc (~14px diameter)
      ctx.beginPath();
      ctx.arc(ballX, ballY, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#e8e4dc';
      ctx.fill();

      ctx.restore();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement !== containerRef.current) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setEngaged(true);
        keys.left = true;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setEngaged(true);
        keys.right = true;
      }
      if (e.key === ' ') {
        e.preventDefault();
        setEngaged(true);
        if (outcomeRef.current !== 'none') {
          resetSignalRef.current += 1;
        }
        setLaunched(true);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') keys.left = false;
      if (e.key === 'ArrowRight') keys.right = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    setEngaged(true);
    const rect = e.currentTarget.getBoundingClientRect();
    paddleXRef.current = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
  };

  const handleClick = () => {
    setEngaged(true);
    if (outcome !== 'none') {
      resetSignalRef.current += 1;
    }
    setLaunched(true);
  };

  return (
    <section id="play" className="bg-[#050505] text-white py-24 md:py-32 px-4 sm:px-6 md:px-16">
      <div className="mx-auto max-w-5xl">
        <div className="relative">
          <p className="mb-5 inline-block pb-1 border-b-2 border-[var(--accent)] text-xs sm:text-sm font-medium tracking-wide text-white/80">
            Break it if you can. It still ships.
          </p>

          <div
            ref={containerRef}
            role="application"
            aria-roledescription="brick breaker"
            aria-label="Hello World — a playable headline. Arrow keys move the paddle, space launches the ball."
            tabIndex={0}
            onPointerEnter={handlePointerMove}
            onPointerMove={handlePointerMove}
            onClick={handleClick}
            style={{ touchAction: engaged ? 'none' : 'auto' }}
            className={`relative w-full aspect-[5/6] sm:aspect-[4/3] lg:aspect-[16/9] select-none outline-none rounded-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
              engaged ? 'cursor-none' : 'cursor-pointer'
            }`}
          >
            <canvas aria-hidden="true" className="block w-full h-full" ref={canvasRef} />

            {/* Engaged state: 3-dot lives indicator top-right */}
            {engaged ? (
              <div className="absolute top-3 right-3 flex gap-1.5 pointer-events-none" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i < livesLeft ? 'bg-[var(--accent)]' : 'bg-white/15'
                    }`}
                  />
                ))}
              </div>
            ) : (
              /* Initial idle state (before pointer enters): bottom-right Play button */
              <div className="absolute bottom-4 right-4 flex items-center gap-4 pointer-events-none">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClick();
                  }}
                  className="pointer-events-auto cursor-pointer px-5 py-2 bg-[#050505] border border-[var(--accent)]/50 text-[var(--accent)] text-xs sm:text-sm tracking-[0.3em] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  Play
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
