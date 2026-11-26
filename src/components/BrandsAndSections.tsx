import { useState } from 'react';
import {
  ArrowRight,
  BadgePercent,
  Building2,
  CalendarClock,
  Car,
  CheckCircle2,
  CreditCard,
  Gift,
  KeyRound,
  MessageCircle,
  Phone,
  Repeat,
  Wrench,
} from 'lucide-react';
import { BRANDS, DIRECT_CONTACT, SHOWROOM_ASSETS } from '../data/cars';
import { BrandLogo } from './BrandLogo';

function BrandEmblem({ brand }: { brand: string }) {
  switch (brand) {
    case 'Mercedes-Benz':
      return (
        <div className="flex flex-col items-center gap-1">
          <svg
            viewBox="0 0 36 36"
            className="w-7 h-7 text-slate-800"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="13" />
            <path
              d="M18 5V18L7.5 25.5M18 18L28.5 25.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[9.5px] font-extrabold tracking-wider text-slate-900 uppercase">
            MERCEDES-BENZ
          </span>
        </div>
      );
    case 'Geo':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 40 28"
            className="w-9 h-6 text-[#2563EB]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="20" cy="14" r="10.5" />
            <path d="M9.5 14H30.5M20 3.5V24.5" strokeWidth="1.6" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-[0.2em] text-slate-900 uppercase">
            GEO WAGON
          </span>
        </div>
      );
    case 'BMW':
      return (
        <div className="flex flex-col items-center gap-1">
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="13" fill="#111827" stroke="#334155" strokeWidth="1.5" />
            <path d="M18 8A10 10 0 0 1 28 18H18V8Z" fill="#2563EB" />
            <path d="M18 28A10 10 0 0 1 8 18H18V28Z" fill="#2563EB" />
            <path d="M18 8A10 10 0 0 0 8 18H18V8Z" fill="#FFFFFF" />
            <path d="M18 28A10 10 0 0 0 28 18H18V28Z" fill="#FFFFFF" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-[0.2em] text-slate-900 uppercase">
            BMW
          </span>
        </div>
      );
    case 'Honda':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 36 28"
            className="w-8 h-6 text-slate-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <rect x="4" y="3" width="28" height="22" rx="5" />
            <path d="M11 8V20M25 8V20M11 14H25" strokeLinecap="round" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-[0.18em] text-[#B91C1C] uppercase">
            HONDA
          </span>
        </div>
      );
    case 'Hyundai':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 44 24"
            className="w-10 h-6 text-[#1E3A8A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <ellipse cx="22" cy="12" rx="18" ry="9" />
            <path d="M13 17L18 7M26 17L31 7M15.5 12H28.5" strokeLinecap="round" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-widest text-[#1E3A8A] uppercase">
            HYUNDAI
          </span>
        </div>
      );
    case 'Toyota':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 44 28"
            className="w-10 h-6 text-slate-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <ellipse cx="22" cy="14" rx="18" ry="11" />
            <ellipse cx="22" cy="14" rx="5.5" ry="10.5" />
            <ellipse cx="22" cy="10" rx="11" ry="4.5" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-widest text-[#DC2626] uppercase">
            TOYOTA
          </span>
        </div>
      );
    case 'Audi':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 60 22"
            className="w-12 h-5 text-slate-800"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <circle cx="12" cy="11" r="7.5" />
            <circle cx="24" cy="11" r="7.5" />
            <circle cx="36" cy="11" r="7.5" />
            <circle cx="48" cy="11" r="7.5" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-[0.2em] text-slate-900 uppercase">
            AUDI
          </span>
        </div>
      );
    case 'Kia':
      return (
        <div className="flex flex-col items-center justify-center py-1">
          <svg
            viewBox="0 0 64 22"
            className="w-14 h-6 text-slate-900"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            aria-hidden="true"
          >
            <path
              d="M8 18V4M8 12L19 4M12 10L20 18M28 4V18M37 18L46 4L55 18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case 'Tesla':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 36 32"
            className="w-7 h-7 text-[#DC2626]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5 7C12 4.5 24 4.5 31 7L29.5 10C24 8.2 12 8.2 6.5 10L5 7ZM16 10.5H20L18 29L16 10.5Z" />
          </svg>
          <span className="text-[10.5px] font-extrabold tracking-[0.22em] text-slate-900 uppercase">
            TESLA
          </span>
        </div>
      );
    default:
      return (
        <div className="flex flex-col items-center gap-1.5">
          <svg
            viewBox="0 0 48 24"
            className="w-12 h-6 text-[#15803D]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <ellipse cx="24" cy="12" rx="20" ry="9" />
          </svg>
          <span className="text-[9.5px] font-extrabold tracking-[0.16em] text-slate-900 uppercase">
            LAND ROVER
          </span>
        </div>
      );
  }
}

interface TopBrandsSectionProps {
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  onViewAllBrands: () => void;
}

export function TopBrandsSection({
  selectedBrand,
  onSelectBrand,
  onViewAllBrands,
}: TopBrandsSectionProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-4 py-6">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight uppercase text-slate-900">
          OUR <span className="text-[#DC2626]">TOP BRANDS</span>
        </h2>
        <button
          type="button"
          onClick={onViewAllBrands}
          className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#DC2626] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>View All Brands</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-5 gap-3">
        {BRANDS.map((brand) => {
          const isSelected = selectedBrand === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => onSelectBrand(isSelected ? '' : brand)}
              className={`bg-white rounded-lg border px-3 py-4 flex items-center justify-center min-h-[78px] transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#DC2626] ring-2 ring-red-100 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              <BrandEmblem brand={brand} />
            </button>
          );
        })}
      </div>
    </section>
  );
}

interface ValueAndOffersSectionsProps {
  onExploreCars: () => void;
  onRentCars: () => void;
  onOpenOffers: () => void;
  onOpenFinance: () => void;
  onOpenService: (serviceId?: string) => void;
  onOpenAbout: () => void;
}

export function ValueAndOffersSections({
  onExploreCars,
  onRentCars,
  onOpenOffers,
  onOpenFinance,
  onOpenService,
  onOpenAbout,
}: ValueAndOffersSectionsProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="space-y-8 pb-10">
      <section className="max-w-[1280px] mx-auto px-3 sm:px-4 pt-4">
        <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight uppercase text-slate-900 mb-4">
          WHY CHOOSE <span className="text-[#DC2626]">K&amp;A_AUTOS?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-3.5">
          {[
            {
              icon: Car,
              title: 'Wide Range of Cars',
              subtitle: '100+ Cars to buy or rent',
              action: onExploreCars,
            },
            {
              icon: BadgePercent,
              title: 'Best Price Guarantee',
              subtitle: 'Transparent GH₵ pricing',
              action: onOpenOffers,
            },
            {
              icon: CalendarClock,
              title: 'Easy Finance Options',
              subtitle: 'Flexible monthly plans',
              action: onOpenFinance,
            },
            {
              icon: Repeat,
              title: 'Exchange Offers',
              subtitle: 'Best trade-in value',
              action: onOpenOffers,
            },
            {
              icon: Wrench,
              title: 'After Sales Support',
              subtitle: 'Trusted service & support',
              action: () => onOpenService(),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={item.action}
                className="min-h-[56px] bg-white border border-slate-200 hover:border-red-300 hover:shadow-sm rounded-lg px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 text-[#DC2626] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13px] font-bold text-slate-900 truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section id="services-section" className="max-w-[1280px] mx-auto px-3 sm:px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight uppercase text-slate-900">
            SERVICES <span className="text-[#DC2626]">WE OFFER</span>
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <a
              href={DIRECT_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-3 py-1.5 rounded transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="tabular-nums">W/A {DIRECT_CONTACT.whatsapp}</span>
            </a>
            <a
              href={DIRECT_CONTACT.callHref}
              className="inline-flex items-center gap-1.5 bg-[#11161D] hover:bg-black text-white px-3 py-1.5 rounded transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#F87171]" />
              <span className="tabular-nums">Call {DIRECT_CONTACT.call}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              icon: Car,
              title: 'Sell Cars',
              subtitle: 'Mercedes-Benz, Geo Wagon, BMW, Honda, Hyundai & more for sale.',
              cta: 'Browse Cars for Sale',
              action: onExploreCars,
            },
            {
              icon: KeyRound,
              title: 'Car Rentals',
              subtitle: 'Daily, weekly & executive self-drive or chauffeur rentals.',
              cta: 'View Rental Fleet',
              action: onRentCars,
            },
            {
              icon: CreditCard,
              title: 'Postpaid Accounts',
              subtitle: 'We run postpaid accounts with fast setup and direct support.',
              cta: 'Inquire on Postpaid',
              action: () => onOpenService('postpaid-account'),
            },
            {
              icon: Building2,
              title: 'Aza (Male & Female Banks)',
              subtitle: 'Both male and female banks available. Hit us up on W/A or Call.',
              cta: 'Request Aza Service',
              action: () => onOpenService('aza-banks'),
            },
          ].map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.title}
                type="button"
                onClick={service.action}
                className="bg-white border border-slate-200 hover:border-red-300 hover:shadow-sm rounded-lg p-4 text-left flex flex-col justify-between gap-3 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 text-[#DC2626] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900">{service.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#DC2626] inline-flex items-center gap-1">
                  <span>{service.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section id="offers-section" className="max-w-[1280px] mx-auto px-3 sm:px-4">
        <div className="bg-[#11161D] text-white rounded-xl overflow-hidden border border-white/10 shadow-lg p-4 sm:px-7 sm:py-5 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-5 sm:gap-6">
          <div className="flex flex-col min-[380px]:flex-row items-start min-[380px]:items-center gap-3.5 sm:gap-4 shrink-0 w-full xl:w-auto">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-red-500/15 border border-red-400/35 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6 sm:w-7 sm:h-7 text-[#F87171]" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#F87171]">
                EXCLUSIVE OFFERS
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                Great Benefits on Every Booking
              </h3>
              <button
                type="button"
                onClick={onOpenOffers}
                className="mt-2.5 min-h-[40px] border border-[#F87171] text-white hover:bg-[#DC2626] text-xs font-semibold px-4 py-2 rounded inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Explore Offers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-0 flex-1 w-full xl:border-l xl:border-white/10 xl:pl-6">
            <div className="bg-white/5 sm:bg-transparent p-3 sm:p-0 sm:px-4 rounded-lg sm:rounded-none sm:border-r sm:border-white/10">
              <div className="text-sm sm:text-base font-extrabold text-white tabular-nums">
                GH₵ 15,000
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-slate-300 mt-0.5">
                Cash Discount
              </div>
            </div>
            <div className="bg-white/5 sm:bg-transparent p-3 sm:p-0 sm:px-4 rounded-lg sm:rounded-none sm:border-r sm:border-white/10">
              <div className="text-sm sm:text-base font-bold text-white">
                Flexible Rentals
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-slate-300 mt-0.5 tabular-nums">
                From GH₵ 420/day
              </div>
            </div>
            <div className="bg-white/5 sm:bg-transparent p-3 sm:p-0 sm:px-4 rounded-lg sm:rounded-none sm:border-r sm:border-white/10">
              <div className="text-sm sm:text-base font-bold text-white">
                Free Accessories
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-slate-300 mt-0.5">
                On Selected Models
              </div>
            </div>
            <div className="bg-white/5 sm:bg-transparent p-3 sm:p-0 sm:px-4 rounded-lg sm:rounded-none">
              <div className="text-sm sm:text-base font-bold text-white">
                Extended Warranty
              </div>
              <div className="text-[11px] sm:text-[11.5px] text-slate-300 mt-0.5">
                Up to 5 Years
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center shrink-0">
            <svg viewBox="0 0 96 86" className="w-24 h-20" fill="none" aria-hidden="true">
              <rect
                x="14"
                y="34"
                width="68"
                height="44"
                rx="4"
                fill="#1E293B"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <rect
                x="10"
                y="24"
                width="76"
                height="14"
                rx="3"
                fill="#273549"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <rect x="42" y="24" width="12" height="54" fill="#DC2626" />
              <rect x="14" y="48" width="68" height="8" fill="#B91C1C" opacity="0.9" />
              <path d="M48 24C42 12 26 10 24 18C22 24 38 24 48 24Z" fill="#F87171" />
              <path d="M48 24C54 12 70 10 72 18C74 24 58 24 48 24Z" fill="#EF4444" />
            </svg>
          </div>
        </div>
      </section>

      <section id="about-section" className="max-w-[1280px] mx-auto px-3 sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-xs">
            <div className="sm:col-span-6 relative min-h-[200px] sm:min-h-[210px] bg-slate-900">
              <img
                src={SHOWROOM_ASSETS.showroom}
                alt="K&A_AUTOS showroom exterior at dusk in Accra"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 bg-white/95 px-2.5 py-1.5 rounded shadow-sm">
                <BrandLogo variant="light" compact />
              </div>
            </div>

            <div className="sm:col-span-6 p-4 sm:p-6 flex flex-col justify-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                ABOUT US
              </div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 mt-1 leading-snug">
                Your Trusted Showroom &amp; Rentals
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-2.5">
                At K&amp;A_AUTOS, we bring you quality cars to buy or rent, certified
                auto servicing, postpaid accounts, Aza banking support, and transparent
                Ghana Cedis pricing.
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="min-h-[42px] border border-slate-300 hover:border-[#DC2626] hover:bg-red-50/50 text-slate-800 text-xs font-semibold px-4 py-2 rounded inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#11161D] text-white rounded-xl overflow-hidden relative flex items-center border border-slate-800 shadow-sm min-h-[210px]">
            <img
              src={SHOWROOM_ASSETS.headlight}
              alt="Luxury sports car headlight at K&A_AUTOS"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute right-0 top-0 h-full w-3/4 object-cover opacity-80"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#11161D] via-[#11161D]/90 to-[#11161D]/25"
              aria-hidden="true"
            />
            <div className="relative z-10 p-4 sm:p-6 w-full max-w-md">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#F87171]">
                STAY UPDATED
              </div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white mt-1">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Get the latest arrivals, rental deals, service discounts, and GH₵ offers.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 bg-red-950/70 border border-red-400/40 text-red-200 text-xs font-medium px-3.5 py-2.5 rounded">
                  <CheckCircle2 className="w-4 h-4 text-[#F87171] shrink-0" />
                  <span>
                    Subscribed! Watch your inbox for our latest car deals &amp; rental
                    offers.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) {
                      setSubscribed(true);
                      setEmail('');
                    }
                  }}
                  className="mt-4 flex flex-col min-[400px]:flex-row items-stretch gap-2"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 min-h-[44px] bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm px-3.5 py-2.5 rounded focus:outline-none focus:ring-2 focus:ring-[#EF4444]"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
