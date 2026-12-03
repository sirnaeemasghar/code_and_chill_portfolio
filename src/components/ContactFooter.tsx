import { ArrowUpRight } from 'lucide-react';
import contactBgVideo from '../assets/contact_bg.mp4';

export function ContactFooter() {
  return (
    <section
      id="contact"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#050505]"
    >
      {/* Looping Background Video */}
      <div className="absolute inset-0 pointer-events-none">
        <video
          src={contactBgVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/85" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-16 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-halo absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-200">
                Available for work
              </span>
            </div>

            <h2 className="text-[14vw] md:text-[6.5rem] lg:text-[7.5rem] font-black leading-[0.9] tracking-tighter uppercase bg-gradient-to-b from-white via-gray-300 to-gray-800 text-transparent bg-clip-text mb-6 select-none">
              Get in touch
            </h2>

            <p className="text-base md:text-lg text-gray-300 max-w-lg leading-relaxed mb-10">
              Open for freelance work, contract roles and collaborations — React
              Native apps in particular. WhatsApp gets the fastest reply.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/8801890897808"
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="0.28"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs md:text-sm font-semibold uppercase tracking-wider transition-[background-color,transform] duration-200 will-change-transform"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="mailto:hasibulhasan.official0@gmail.com"
                data-magnetic="0.28"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 hover:border-[var(--accent)] hover:text-[var(--accent)] text-white text-xs md:text-sm font-semibold uppercase tracking-wider transition-[border-color,color,transform] duration-200 will-change-transform"
              >
                <span>Send an email</span>
              </a>
            </div>
          </div>

          {/* Right Glass Info Panel */}
          <div className="rounded-3xl bg-white/[0.045] backdrop-blur-xl border border-white/10 divide-y divide-white/[0.08]">
            <div className="p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gray-400 mb-2">
                Email
              </p>
              <a
                href="mailto:hasibulhasan.official0@gmail.com"
                className="hover-rule text-base md:text-xl font-medium text-white break-all pb-0.5"
              >
                hasibulhasan.official0@gmail.com
              </a>
            </div>

            <div className="p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gray-400 mb-2">
                Phone
              </p>
              <a
                href="tel:+8801890897808"
                className="hover-rule text-base md:text-xl font-medium text-white pb-0.5"
              >
                +880 1890897808
              </a>
            </div>

            <div className="p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gray-400 mb-2">
                Based in
              </p>
              <p className="text-base md:text-xl font-medium text-white">
                Gollamari, Khulna, Bangladesh
              </p>
            </div>

            <div className="p-6 md:p-8 flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gray-400">
                Elsewhere
              </p>
              <div className="flex items-center gap-3">
                {/* Google Play */}
                <a
                  href="https://play.google.com/store/apps/developer?id=Hasib"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Play"
                  data-magnetic="0.35"
                  className="w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center text-white transition-colors duration-200 will-change-transform"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/hasibulhasan"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  data-magnetic="0.35"
                  className="w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center text-white transition-colors duration-200 will-change-transform"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/hasib41"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  data-magnetic="0.35"
                  className="w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center text-white transition-colors duration-200 will-change-transform"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 Hasibul Hasan. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#home" className="hover:text-[var(--accent)] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[var(--accent)] transition-colors">
              About
            </a>
            <a href="#service" className="hover:text-[var(--accent)] transition-colors">
              Services
            </a>
            <a href="#project" className="hover:text-[var(--accent)] transition-colors">
              Projects
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <a href="#" className="hover:text-[var(--accent)] transition-colors">
              Privacy policy
            </a>
            <a href="#" className="hover:text-[var(--accent)] transition-colors">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
