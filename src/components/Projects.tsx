import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsProps {
  onOpenComingSoon: () => void;
}

export function Projects({ onOpenComingSoon }: ProjectsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const reveals = section.querySelectorAll<HTMLElement>('[data-reveal="left"]');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -48 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      const parallaxEls = section.querySelectorAll<HTMLElement>('[data-parallax]');
      parallaxEls.forEach((el) => {
        const dist = Number(el.dataset.parallax || 60);
        gsap.fromTo(
          el,
          { y: -dist / 2 },
          {
            y: dist / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="project"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 md:mb-28">
        <div>
          <h2 className="text-[13vw] md:text-[6.5rem] lg:text-[8.5rem] font-black leading-[0.9] tracking-tighter uppercase select-none">
            <span className="bg-gradient-to-b from-white via-gray-300 to-gray-800 text-transparent bg-clip-text">
              SELECTED
            </span>{' '}
            <span className="font-serif italic font-normal lowercase text-[var(--accent)]">
              work
            </span>
          </h2>
        </div>

        <div className="max-w-md flex flex-col items-start gap-6">
          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
            As a software developer and full-stack programmer, I build clean,
            reliable apps across iOS, Android, macOS, and the web — focused on
            performance, simplicity, and real-world utility.
          </p>
          <button
            type="button"
            onClick={onOpenComingSoon}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs md:text-sm font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer"
          >
            <span>Read More</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Alternating Project Cards */}
      <div className="flex flex-col gap-24 lg:gap-40">
        {PROJECTS.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={project.num}
              className={`flex flex-col ${
                isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } items-center gap-10 lg:gap-16`}
            >
              {/* 16:10 Image Frame */}
              <div
                data-reveal="left"
                className="w-full lg:w-[56%] aspect-[16/10] rounded-2xl overflow-hidden bg-[#111] border border-white/10 group relative"
              >
                <div
                  data-parallax="60"
                  className="w-full h-[118%] -mt-[9%] will-change-transform"
                >
                  <img
                    src={project.image}
                    alt={`${project.titleBefore}${project.titleAccent}${project.titleAfter}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="w-full lg:w-[44%] flex flex-col items-start">
                <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-[var(--accent)] mb-3">
                  {project.num}
                </span>

                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight uppercase leading-[1.05] text-white mb-5">
                  {project.titleBefore}
                  {project.titleAccent && (
                    <span className="font-serif italic font-normal lowercase text-[var(--accent)]">
                      {project.titleAccent}
                    </span>
                  )}
                  {project.titleAfter}
                </h3>

                <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs md:text-sm font-semibold uppercase tracking-wider transition-colors duration-300"
                  >
                    <span>{project.primaryLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  {project.githubUrl !== project.primaryUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 hover:border-[var(--accent)] hover:text-[var(--accent)] text-white text-xs md:text-sm font-semibold uppercase tracking-wider transition-colors duration-300"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
