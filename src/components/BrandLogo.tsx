import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`font-display font-extrabold tracking-tight select-none ${
          compact ? 'text-sm' : 'text-lg sm:text-xl'
        } ${variant === 'light' ? 'text-slate-900' : 'text-white'}`}
      >
        K&amp;A_<span className="text-[#DC2626]">AUTOS</span>
      </span>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center select-none shrink-0 ${
        compact
          ? 'bg-[#0E1218]/80 backdrop-blur-xs border border-white/15 rounded-lg px-2.5 py-1.5 shadow-sm'
          : ''
      }`}
    >
      <img
        src="/assets/aistudio/ka_autos_logo_clean.png"
        alt="K&A_AUTOS"
        onError={() => setImgFailed(true)}
        className={`w-auto object-contain block drop-shadow-[0_3px_10px_rgba(0,0,0,0.55)] ${
          compact ? 'h-7 sm:h-8' : variant === 'dark' ? 'h-10 sm:h-11' : 'h-9 sm:h-10'
        }`}
      />
    </div>
  );
}
