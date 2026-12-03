import { ArrowLeft } from 'lucide-react';

interface ComingSoonProps {
  onGoBack: () => void;
}

export function ComingSoon({ onGoBack }: ComingSoonProps) {
  return (
    <div className="min-h-screen w-full bg-black text-[var(--accent)] flex flex-col items-center justify-center px-6 text-center animate-enter-bottom-right">
      <h1 className="animate-water-fill text-[15vw] md:text-[8.5rem] lg:text-[11rem] font-black tracking-tighter uppercase leading-none select-none mb-10">
        COMING SOON
      </h1>

      <button
        type="button"
        onClick={onGoBack}
        className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs md:text-sm font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
        <span>Go Back</span>
      </button>
    </div>
  );
}
