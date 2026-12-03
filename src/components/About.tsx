import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_HIGHLIGHTS, ABOUT_TEXT, STACK_ROWS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const words = ABOUT_TEXT.split(' ');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const wordEls = section.querySelectorAll<HTMLElement>('.word');
      gsap.fromTo(
        wordEls,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section.querySelector('[data-about-card]'),
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
        {/* Left Column */}
        <div>
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 mb-3">
            About me
          </p>
          <h2 className="text-[18vw] md:text-[9rem] lg:text-[11rem] xl:text-[13rem] font-black leading-[0.85] tracking-tighter uppercase bg-gradient-to-b from-white via-gray-300 to-gray-800 text-transparent bg-clip-text select-none">
            Intro
          </h2>
        </div>

        {/* Right Glass Card */}
        <div
          data-about-card
          className="rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/[0.07] transition-colors duration-500 p-7 md:p-11"
        >
          <p className="text-lg md:text-2xl lg:text-[1.65rem] leading-[1.55] font-light text-gray-300">
            {words.map((word, i) => {
              const isHighlighted = ABOUT_HIGHLIGHTS.has(word);
              return (
                <span
                  key={`${word}-${i}`}
                  className={`word inline-block mr-[0.28em] transition-colors duration-300 ${
                    isHighlighted ? 'font-semibold text-white' : 'text-gray-300'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>

      {/* The Stack Marquee */}
      <div className="mt-20 md:mt-28">
        <div className="flex items-center gap-6 mb-8">
          <span className="text-[11px] uppercase tracking-[0.32em] text-gray-500 shrink-0">
            THE STACK
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="flex flex-col gap-3.5">
          {STACK_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="marquee-row py-1">
              <div
                className="marquee-track flex items-center gap-3"
                style={
                  {
                    '--marquee-duration': row.duration,
                    '--marquee-direction': row.direction,
                  } as React.CSSProperties
                }
              >
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-3 pr-3">
                    {row.items.map((tech) => (
                      <span
                        key={`${dup}-${tech}`}
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs md:text-sm text-gray-300 whitespace-nowrap hover:border-[var(--accent)]/40 hover:text-white transition-colors duration-300"
                      >
                        <span className="h-1 w-1 rounded-full bg-[var(--accent)] opacity-75" />
                        {tech}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
