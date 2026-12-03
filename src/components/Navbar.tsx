import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      const marker = window.innerHeight * 0.4;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= marker) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        aria-label="Main"
        className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/70 backdrop-blur-md border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            className="group relative inline-flex items-center font-black text-xl md:text-2xl tracking-widest uppercase text-white"
          >
            <span>HASIBUL</span>
            <span className="hidden md:inline-block ml-2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent)]">
              HASAN
            </span>
            <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`group relative py-1 text-sm tracking-wider uppercase transition-colors duration-300 ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-gray-300 hover:text-[var(--accent)]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--accent)] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-2 text-white focus:outline-none"
          >
            <span
              className={`block h-px w-6 bg-current transition-transform duration-300 ${
                menuOpen ? 'translate-y-[4.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-px w-6 bg-current transition-transform duration-300 ${
                menuOpen ? '-translate-y-[4.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>

        {/* Bottom Scroll Progress Line */}
        <div
          className="h-px w-full origin-left bg-[var(--accent)] opacity-60 will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center gap-6 transition-all duration-500 md:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_ITEMS.map((item, idx) => (
          <a
            key={item.id}
            href={item.href}
            onClick={handleLinkClick}
            style={{
              transitionDelay: menuOpen ? `${120 + idx * 60}ms` : '0ms',
            }}
            className={`text-3xl font-black uppercase tracking-widest transition-all duration-500 ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            } ${activeId === item.id ? 'text-[var(--accent)]' : 'text-white hover:text-[var(--accent)]'}`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
