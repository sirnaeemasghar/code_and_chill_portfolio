import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll<HTMLElement>('[data-reveal-line]');
      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('[data-reveal-lines]'),
            start: 'top 85%',
            once: true,
          },
        }
      );

      const rows = section.querySelectorAll<HTMLElement>('[data-service-row]');
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { '--rule-scale': 0 } as gsap.TweenVars,
          {
            '--rule-scale': 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          } as gsap.TweenVars
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleRow = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="service"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 max-w-7xl mx-auto"
    >
      {/* Right-Aligned Display Heading */}
      <div
        data-reveal-lines="true"
        className="flex flex-col items-end text-right mb-16 md:mb-24"
      >
        <h2 className="text-[12vw] md:text-[6.5rem] lg:text-[8.5rem] font-black leading-[0.9] tracking-tighter uppercase select-none">
          <span className="block overflow-hidden">
            <span
              data-reveal-line
              className="block bg-gradient-to-b from-white via-gray-300 to-gray-800 text-transparent bg-clip-text"
            >
              WHAT WE
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              data-reveal-line
              className="block bg-gradient-to-b from-white via-gray-300 to-gray-800 text-transparent bg-clip-text"
            >
              CAN DO
            </span>
          </span>
        </h2>
      </div>

      {/* Accordion Rows */}
      <div className="border-t border-white/[0.14]">
        {SERVICES.map((service, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={service.num}
              data-service-row="true"
              className={`service-row transition-colors duration-500 ${
                isOpen ? 'bg-[var(--surface-lit)] text-[var(--surface-lit-ink)]' : 'bg-transparent text-white'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleRow(idx)}
                aria-expanded={isOpen}
                className="w-full py-6 md:py-8 px-4 md:px-8 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <div className="flex items-baseline gap-4 md:gap-8">
                  <span
                    className={`font-mono text-xs md:text-sm tracking-widest transition-colors duration-300 ${
                      isOpen ? 'text-[var(--surface-lit-ink-soft)]' : 'text-[var(--accent)]/70'
                    }`}
                  >
                    {service.num}
                  </span>
                  <span className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black tracking-tight uppercase">
                    {service.title}
                  </span>
                </div>

                <span
                  className={`shrink-0 w-9 h-9 md:w-11 md:h-11 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isOpen
                      ? 'border-[var(--surface-lit-ink)]/30 bg-[var(--surface-lit-ink)] text-[var(--surface-lit)] rotate-45'
                      : 'border-white/20 text-white group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
                </span>
              </button>

              {/* Expandable Content */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 md:px-8 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Bullets */}
                    <ul className="space-y-2.5 md:pl-12">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm md:text-base text-[var(--surface-lit-ink)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-2 h-2 bg-[var(--surface-lit-ink)] shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Summary & CTA */}
                    <div className="flex flex-col justify-between gap-6">
                      <p className="text-sm md:text-base leading-relaxed text-[var(--surface-lit-ink-soft)]">
                        {service.summary}
                      </p>

                      {service.showProjectsBtn && (
                        <div>
                          <a
                            href="#project"
                            className="group relative inline-flex items-center gap-3 px-6 py-3 bg-[var(--surface-lit-ink)] text-[var(--surface-lit)] text-xs md:text-sm font-bold uppercase tracking-widest hover:bg-black transition-colors duration-300"
                          >
                            {/* Corner Brackets */}
                            <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-[var(--surface-lit-ink)]" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-[var(--surface-lit-ink)]" />
                            <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-[var(--surface-lit-ink)]" />
                            <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-[var(--surface-lit-ink)]" />
                            <span>VIEW PROJECTS</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
