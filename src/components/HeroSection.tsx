import { useState } from 'react';
import { ArrowRight, Car, ChevronDown } from 'lucide-react';
import { BRANDS, CARS, HERO_SLIDES } from '../data/cars';

interface HeroSectionProps {
  selectedBrand: string;
  selectedModel: string;
  minPrice: string;
  maxPrice: string;
  onFilterChange: (filters: {
    brand: string;
    model: string;
    minPrice: string;
    maxPrice: string;
  }) => void;
  onApplySearch: () => void;
  onExploreCars: () => void;
  onRentCars: () => void;
  onBookTestDrive: () => void;
  onBookService: () => void;
}

export function HeroSection({
  selectedBrand,
  selectedModel,
  minPrice,
  maxPrice,
  onFilterChange,
  onApplySearch,
  onExploreCars,
  onRentCars,
  onBookTestDrive,
  onBookService,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = HERO_SLIDES[slideIndex];
  const modelsForBrand = Array.from(
    new Set(CARS.filter((c) => !selectedBrand || c.brand === selectedBrand).map((c) => c.model))
  );

  const handleAction = (action: 'explore' | 'rent' | 'test-drive' | 'service') => {
    if (action === 'explore') onExploreCars();
    else if (action === 'rent') onRentCars();
    else if (action === 'test-drive') onBookTestDrive();
    else onBookService();
  };

  return (
    <section className="relative">
      <div className="relative bg-[#0B0F15] text-white overflow-hidden min-h-[540px] sm:min-h-[620px] lg:min-h-[660px] flex items-center justify-center">
        <img
          src={slide.image}
          alt={slide.imageAlt}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02] transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-slate-950/50" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0E1218]/65 via-slate-950/30 to-[#0B0F15]/85"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10 pt-10 pb-22 text-center flex flex-col items-center">
          <h1 className="font-hero-serif text-[34px] sm:text-6xl lg:text-[72px] leading-[1.06] tracking-tight text-balance">
            <span className="block font-bold text-white">{slide.headlineTop}</span>
            <span className="block italic font-normal text-[#F87171] mt-1.5">
              {slide.headlineAccent}
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
            {slide.subtitle}
          </p>

          <div className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => handleAction(slide.primaryAction)}
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-7 sm:px-8 py-3.5 sm:py-4 min-h-[44px] rounded-md transition-colors shadow-lg cursor-pointer whitespace-nowrap"
            >
              {slide.primaryLabel}
            </button>
            <button
              type="button"
              onClick={() => handleAction(slide.secondaryAction)}
              className="bg-black/55 hover:bg-white/15 text-white border border-[#EF4444]/85 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-7 sm:px-8 py-3.5 sm:py-4 min-h-[44px] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {slide.secondaryLabel}
            </button>
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.headlineTop}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex ? 'bg-[#EF4444] scale-125' : 'bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1140px] mx-auto px-3 sm:px-4 -mt-8 relative z-30">
        <div className="bg-white rounded-lg shadow-xl border border-slate-200 p-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex items-center gap-2.5 pr-2 shrink-0">
            <span className="w-9 h-9 rounded-full bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Car className="w-4 h-4" />
            </span>
            <span className="text-sm font-bold text-slate-900 whitespace-nowrap">
              Find Your Perfect Car
            </span>
          </div>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 flex-1">
            <div className="relative">
              <select
                aria-label="Select Brand"
                value={selectedBrand}
                onChange={(e) =>
                  onFilterChange({
                    brand: e.target.value,
                    model: '',
                    minPrice,
                    maxPrice,
                  })
                }
                className="w-full min-h-[44px] appearance-none bg-white border border-slate-300 rounded px-3 py-2.5 pr-8 text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-[#DC2626] cursor-pointer"
              >
                <option value="">Select Brand</option>
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                aria-label="Select Model"
                value={selectedModel}
                onChange={(e) =>
                  onFilterChange({
                    brand: selectedBrand,
                    model: e.target.value,
                    minPrice,
                    maxPrice,
                  })
                }
                className="w-full min-h-[44px] appearance-none bg-white border border-slate-300 rounded px-3 py-2.5 pr-8 text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-[#DC2626] cursor-pointer"
              >
                <option value="">Select Model</option>
                {modelsForBrand.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                aria-label="Minimum Price"
                value={minPrice}
                onChange={(e) =>
                  onFilterChange({
                    brand: selectedBrand,
                    model: selectedModel,
                    minPrice: e.target.value,
                    maxPrice,
                  })
                }
                className="w-full min-h-[44px] appearance-none bg-white border border-slate-300 rounded px-3 py-2.5 pr-8 text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-[#DC2626] cursor-pointer tabular-nums"
              >
                <option value="">Min Price (GH₵)</option>
                <option value="100000">GH₵ 100,000+</option>
                <option value="250000">GH₵ 250,000+</option>
                <option value="450000">GH₵ 450,000+</option>
                <option value="700000">GH₵ 700,000+</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                aria-label="Maximum Price"
                value={maxPrice}
                onChange={(e) =>
                  onFilterChange({
                    brand: selectedBrand,
                    model: selectedModel,
                    minPrice,
                    maxPrice: e.target.value,
                  })
                }
                className="w-full min-h-[44px] appearance-none bg-white border border-slate-300 rounded px-3 py-2.5 pr-8 text-xs sm:text-sm text-slate-700 focus:outline-none focus:border-[#DC2626] cursor-pointer tabular-nums"
              >
                <option value="">Max Price (GH₵)</option>
                <option value="300000">Up to GH₵ 300,000</option>
                <option value="550000">Up to GH₵ 550,000</option>
                <option value="850000">Up to GH₵ 850,000</option>
                <option value="2500000">Up to GH₵ 2,500,000</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <button
            type="button"
            onClick={onApplySearch}
            className="min-h-[44px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Search Cars</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
