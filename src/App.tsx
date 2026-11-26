/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import {
  TopBrandsSection,
  ValueAndOffersSections,
} from './components/BrandsAndSections';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  BookingModal,
  CarDetailsModal,
  CompareModal,
  FinanceModal,
  InfoModal,
  WishlistModal,
} from './components/Modals';
import { PopularCarsSection } from './components/PopularCarsSection';
import { SeoHead } from './components/SeoHead';
import { CARS } from './data/cars';
import {
  BookingMode,
  Car,
  ConditionFilter,
  DealMode,
  InfoModalType,
  NavId,
  YearRange,
} from './types/car';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavId>('home');
  const [searchBrand, setSearchBrand] = useState('');
  const [searchQuery, setSearchQuery] = useState(() =>
    typeof window === 'undefined'
      ? ''
      : new URLSearchParams(window.location.search).get('q') || ''
  );
  const [heroBrand, setHeroBrand] = useState('');
  const [heroModel, setHeroModel] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [dealMode, setDealMode] = useState<DealMode>('all');
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>('All');
  const [yearRange, setYearRange] = useState<YearRange>('all');
  const [bodyTypeFilter, setBodyTypeFilter] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [bookingModal, setBookingModal] = useState<{
    open: boolean;
    mode: BookingMode;
    car?: Car;
    serviceId?: string;
  }>({ open: false, mode: 'buy' });
  const [compareOpen, setCompareOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [financeOpen, setFinanceOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const effectiveBrand = heroBrand || searchBrand;

  const filteredCars = useMemo(() => {
    return CARS.filter((car) => {
      if (dealMode === 'buy' && car.availableFor === 'Rent Only') return false;
      if (dealMode === 'rent' && car.availableFor === 'Buy Only') return false;
      if (conditionFilter !== 'All' && car.condition !== conditionFilter)
        return false;
      if (bodyTypeFilter && car.bodyType !== bodyTypeFilter) return false;
      if (effectiveBrand && car.brand !== effectiveBrand) return false;
      if (heroModel && car.model !== heroModel) return false;
      if (minPrice && car.priceGhs < Number(minPrice)) return false;
      if (maxPrice && car.priceGhs > Number(maxPrice)) return false;
      if (yearRange === '2024-2026' && (car.year < 2024 || car.year > 2026))
        return false;
      if (yearRange === '2020-2023' && (car.year < 2020 || car.year > 2023))
        return false;
      if (yearRange === '2015-2019' && (car.year < 2015 || car.year > 2019))
        return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${car.fullName} ${car.brand} ${car.model} ${car.bodyType} ${car.fuel} ${car.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    dealMode,
    conditionFilter,
    yearRange,
    bodyTypeFilter,
    effectiveBrand,
    heroModel,
    minPrice,
    maxPrice,
    searchQuery,
  ]);

  const hasActiveFilters = !!(
    effectiveBrand ||
    heroModel ||
    minPrice ||
    maxPrice ||
    searchQuery.trim() ||
    dealMode !== 'all' ||
    conditionFilter !== 'All' ||
    yearRange !== 'all' ||
    bodyTypeFilter
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setSearchBrand('');
    setSearchQuery('');
    setHeroBrand('');
    setHeroModel('');
    setMinPrice('');
    setMaxPrice('');
    setDealMode('all');
    setConditionFilter('All');
    setYearRange('all');
    setBodyTypeFilter('');
    setCarouselOffset(0);
  };

  const handleSelectNav = (nav: NavId, sub?: string) => {
    setActiveNav(nav);
    if (nav === 'home') {
      resetFilters();
      setShowAll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (nav === 'buy-cars') {
      setDealMode('buy');
      setConditionFilter('All');
      setShowAll(true);
      setCarouselOffset(0);
      if (sub && sub.startsWith('Body:')) {
        setBodyTypeFilter(sub.split(':')[1]);
      } else {
        setBodyTypeFilter('');
      }
      scrollToSection('popular-cars');
    } else if (nav === 'rent-cars') {
      setDealMode('rent');
      setConditionFilter('All');
      setShowAll(true);
      setCarouselOffset(0);
      if (sub && sub.startsWith('Body:')) {
        setBodyTypeFilter(sub.split(':')[1]);
      } else {
        setBodyTypeFilter('');
      }
      scrollToSection('popular-cars');
    } else if (nav === 'used-cars') {
      setDealMode('all');
      setConditionFilter('Used');
      setShowAll(true);
      setCarouselOffset(0);
      if (sub === 'Used:Under300k') {
        setMaxPrice('300000');
        setBodyTypeFilter('');
      } else if (sub === 'Used:Wagon') {
        setBodyTypeFilter('Wagon');
        setMaxPrice('');
      } else {
        setBodyTypeFilter('');
        setMaxPrice('');
      }
      scrollToSection('popular-cars');
    } else if (nav === 'offers') {
      scrollToSection('offers-section');
    } else if (nav === 'finance') {
      setFinanceOpen(true);
    } else if (nav === 'services') {
      setBookingModal({ open: true, mode: 'service', serviceId: sub });
    } else if (nav === 'about') {
      scrollToSection('about-section');
    } else if (nav === 'blog') {
      setInfoModal('blog');
    } else if (nav === 'contact') {
      setInfoModal('contact');
    }
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length >= 3
        ? [...prev.slice(1), id]
        : [...prev, id]
    );
  };

  const wishlistCars = CARS.filter((c) => wishlistIds.includes(c.id));
  const compareCars = CARS.filter((c) => compareIds.includes(c.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827]">
      <SeoHead
        activeNav={activeNav}
        dealMode={dealMode}
        selectedBrand={effectiveBrand}
        selectedCar={selectedCar}
        cars={filteredCars}
      />

      <Header
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        searchQuery={searchQuery}
        searchBrand={searchBrand}
        onSearchChange={(brand, query) => {
          setSearchBrand(brand);
          setSearchQuery(query);
          setCarouselOffset(0);
        }}
        onSearchSubmit={() => {
          setShowAll(true);
          scrollToSection('popular-cars');
        }}
        compareCount={compareIds.length}
        wishlistCount={wishlistIds.length}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBooking={(mode) => setBookingModal({ open: true, mode })}
        onOpenContact={() => setInfoModal('contact')}
      />

      <main className="flex-1">
        <HeroSection
          selectedBrand={heroBrand}
          selectedModel={heroModel}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onFilterChange={({ brand, model, minPrice: minP, maxPrice: maxP }) => {
            setHeroBrand(brand);
            setHeroModel(model);
            setMinPrice(minP);
            setMaxPrice(maxP);
            setCarouselOffset(0);
          }}
          onApplySearch={() => {
            setShowAll(true);
            scrollToSection('popular-cars');
          }}
          onExploreCars={() => {
            setShowAll(true);
            scrollToSection('popular-cars');
          }}
          onRentCars={() => {
            setDealMode('rent');
            setShowAll(true);
            scrollToSection('popular-cars');
          }}
          onBookTestDrive={() => setBookingModal({ open: true, mode: 'buy' })}
          onBookService={() => setBookingModal({ open: true, mode: 'service' })}
        />

        <PopularCarsSection
          cars={filteredCars}
          showAll={showAll}
          onToggleShowAll={() => {
            setShowAll((prev) => !prev);
            setCarouselOffset(0);
          }}
          dealMode={dealMode}
          onDealModeChange={(mode) => {
            setDealMode(mode);
            setCarouselOffset(0);
          }}
          conditionFilter={conditionFilter}
          onConditionChange={(cond) => {
            setConditionFilter(cond);
            setCarouselOffset(0);
          }}
          bodyTypeFilter={bodyTypeFilter}
          onBodyTypeChange={(body) => {
            setBodyTypeFilter(body);
            setCarouselOffset(0);
          }}
          yearRange={yearRange}
          onYearRangeChange={(range) => {
            setYearRange(range);
            setCarouselOffset(0);
          }}
          activeBrandLabel={effectiveBrand}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
          carouselOffset={carouselOffset}
          onShiftCarousel={(dir) => {
            setCarouselOffset((prev) =>
              dir === 'next'
                ? Math.min(prev + 5, Math.max(0, filteredCars.length - 15))
                : Math.max(0, prev - 5)
            );
          }}
          wishlistIds={wishlistIds}
          compareIds={compareIds}
          onToggleWishlist={toggleWishlist}
          onToggleCompare={toggleCompare}
          onViewDetails={(car) => setSelectedCar(car)}
          onBookCar={(car, mode) =>
            setBookingModal({ open: true, mode, car })
          }
        />

        <TopBrandsSection
          selectedBrand={effectiveBrand}
          onSelectBrand={(brand) => {
            setHeroBrand(brand);
            setSearchBrand('');
            setHeroModel('');
            setCarouselOffset(0);
            if (brand) {
              setShowAll(true);
              scrollToSection('popular-cars');
            }
          }}
          onViewAllBrands={() => {
            resetFilters();
            setShowAll(true);
            scrollToSection('popular-cars');
          }}
        />

        <ValueAndOffersSections
          onExploreCars={() => {
            setShowAll(true);
            scrollToSection('popular-cars');
          }}
          onRentCars={() => {
            setDealMode('rent');
            setShowAll(true);
            scrollToSection('popular-cars');
          }}
          onOpenOffers={() => setInfoModal('offers')}
          onOpenFinance={() => setFinanceOpen(true)}
          onOpenService={(serviceId) =>
            setBookingModal({ open: true, mode: 'service', serviceId })
          }
          onOpenAbout={() => setInfoModal('about')}
        />
      </main>

      <Footer
        onSelectNav={handleSelectNav}
        onOpenBooking={(mode) => setBookingModal({ open: true, mode })}
        onOpenContact={() => setInfoModal('contact')}
      />

      {selectedCar && (
        <CarDetailsModal
          car={selectedCar}
          isWishlisted={wishlistIds.includes(selectedCar.id)}
          isCompared={compareIds.includes(selectedCar.id)}
          onToggleWishlist={toggleWishlist}
          onToggleCompare={toggleCompare}
          onBookAction={(car, mode) =>
            setBookingModal({ open: true, mode, car })
          }
          onClose={() => setSelectedCar(null)}
        />
      )}

      {bookingModal.open && (
        <BookingModal
          initialMode={bookingModal.mode}
          initialCar={bookingModal.car}
          initialServiceId={bookingModal.serviceId}
          onClose={() => setBookingModal({ open: false, mode: 'buy' })}
        />
      )}

      {compareOpen && (
        <CompareModal
          compareCars={compareCars}
          onRemoveCompare={toggleCompare}
          onBookCar={(car, mode) =>
            setBookingModal({ open: true, mode, car })
          }
          onClose={() => setCompareOpen(false)}
        />
      )}

      {wishlistOpen && (
        <WishlistModal
          wishlistCars={wishlistCars}
          onRemoveWishlist={toggleWishlist}
          onViewDetails={(car) => setSelectedCar(car)}
          onBookCar={(car, mode) =>
            setBookingModal({ open: true, mode, car })
          }
          onClose={() => setWishlistOpen(false)}
        />
      )}

      {financeOpen && (
        <FinanceModal
          onClose={() => setFinanceOpen(false)}
          onApplyCallback={() => setInfoModal('contact')}
        />
      )}

      {infoModal && (
        <InfoModal
          type={infoModal}
          onClose={() => setInfoModal(null)}
          onBookBuy={() => setBookingModal({ open: true, mode: 'buy' })}
          onBookRent={() => setBookingModal({ open: true, mode: 'rent' })}
        />
      )}
    </div>
  );
}
