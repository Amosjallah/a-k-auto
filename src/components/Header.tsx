import { useState } from 'react';
import {
  ChevronDown,
  GitCompareArrows,
  Heart,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { BRANDS } from '../data/cars';
import { BookingMode, NavId } from '../types/car';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeNav: NavId;
  onSelectNav: (nav: NavId, sub?: string) => void;
  searchQuery: string;
  searchBrand: string;
  onSearchChange: (brand: string, query: string) => void;
  onSearchSubmit: () => void;
  compareCount: number;
  wishlistCount: number;
  onOpenCompare: () => void;
  onOpenWishlist: () => void;
  onOpenBooking: (mode: BookingMode) => void;
  onOpenContact: () => void;
}

export function Header({
  activeNav,
  onSelectNav,
  searchQuery,
  searchBrand,
  onSearchChange,
  onSearchSubmit,
  compareCount,
  wishlistCount,
  onOpenCompare,
  onOpenWishlist,
  onOpenBooking,
  onOpenContact,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<'buy' | 'rent' | 'used' | 'services' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = (isActive: boolean) =>
    `relative h-[68px] px-2 xl:px-3 text-[13px] font-semibold tracking-wide inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header className="w-full sticky top-0 z-40 bg-[#0E1218]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-[68px] flex items-center justify-between gap-3 lg:gap-4 xl:gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setOpenDropdown(null);
            onSelectNav('home');
          }}
          className="flex items-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
          aria-label="K&A_AUTOS Home"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              onSelectNav('home');
            }}
            className={navLinkClass(activeNav === 'home')}
          >
            <span>Home</span>
            {activeNav === 'home' && (
              <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
            )}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('buy')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => onSelectNav('buy-cars', 'All')}
              className={navLinkClass(activeNav === 'buy-cars')}
            >
              <span>Buy Cars</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              {activeNav === 'buy-cars' && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
              )}
            </button>
            {openDropdown === 'buy' && (
              <div className="absolute left-0 top-full w-52 bg-[#161C26] text-slate-200 rounded-b-lg shadow-2xl border border-white/10 py-1.5 z-50">
                {['All Cars for Sale', 'SUV', 'Sedan', 'Wagon', 'Hatchback'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onSelectNav('buy-cars', item === 'All Cars for Sale' ? 'All' : `Body:${item}`);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium hover:bg-white/5 hover:text-[#F87171] transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('rent')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => onSelectNav('rent-cars', 'All')}
              className={navLinkClass(activeNav === 'rent-cars')}
            >
              <span>Rent Cars</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              {activeNav === 'rent-cars' && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
              )}
            </button>
            {openDropdown === 'rent' && (
              <div className="absolute left-0 top-full w-56 bg-[#161C26] text-slate-200 rounded-b-lg shadow-2xl border border-white/10 py-1.5 z-50">
                {[
                  { label: 'All Rental Vehicles', sub: 'All' },
                  { label: 'Luxury & Executive Sedans', sub: 'Body:Sedan' },
                  { label: 'Geo & Luxury Wagons', sub: 'Body:Wagon' },
                  { label: 'SUVs & 4x4 Rentals', sub: 'Body:SUV' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onSelectNav('rent-cars', item.sub);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium hover:bg-white/5 hover:text-[#F87171] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('used')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => onSelectNav('used-cars', 'Used')}
              className={navLinkClass(activeNav === 'used-cars')}
            >
              <span>Used Cars</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              {activeNav === 'used-cars' && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
              )}
            </button>
            {openDropdown === 'used' && (
              <div className="absolute left-0 top-full w-60 bg-[#161C26] text-slate-200 rounded-b-lg shadow-2xl border border-white/10 py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    onSelectNav('used-cars', 'Used');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium hover:bg-white/5 hover:text-[#F87171] cursor-pointer"
                >
                  All Certified Used (2015–2024)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    onSelectNav('used-cars', 'Used:Under300k');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium hover:bg-white/5 hover:text-[#F87171] cursor-pointer"
                >
                  Used Cars Under GH₵ 300,000
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    onSelectNav('used-cars', 'Used:Wagon');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium hover:bg-white/5 hover:text-[#F87171] cursor-pointer"
                >
                  Certified Used Wagons &amp; SUVs
                </button>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => onSelectNav('services')}
              className={navLinkClass(activeNav === 'services')}
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              {activeNav === 'services' && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
              )}
            </button>
            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full w-60 bg-[#161C26] text-slate-200 rounded-b-lg shadow-2xl border border-white/10 py-1.5 z-50">
                {[
                  { label: 'Postpaid Accounts Service', sub: 'postpaid-account' },
                  { label: 'Aza (Male & Female Banks)', sub: 'aza-banks' },
                  { label: 'Periodic Car Maintenance', sub: 'periodic' },
                  { label: 'AC & Climate Servicing', sub: 'ac-cooling' },
                  { label: '3D Wheel Alignment', sub: 'wheel-care' },
                  { label: 'Detailing & Ceramic Coat', sub: 'detailing' },
                ].map((item) => (
                  <button
                    key={item.sub}
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onSelectNav('services', item.sub);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium hover:bg-white/5 hover:text-[#F87171] cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectNav('offers')}
            className={navLinkClass(activeNav === 'offers')}
          >
            <span>Offers</span>
            {activeNav === 'offers' && (
              <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectNav('finance')}
            className={navLinkClass(activeNav === 'finance')}
          >
            <span>Finance</span>
            {activeNav === 'finance' && (
              <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectNav('about')}
            className={navLinkClass(activeNav === 'about')}
          >
            <span>About</span>
            {activeNav === 'about' && (
              <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#DC2626] rounded-full" />
            )}
          </button>
        </nav>

        {/* Zone 3: Focused Utility Actions & Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle vehicle search"
            title="Search Vehicles"
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-[#DC2626] border-[#DC2626] text-white'
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-white/25'
            }`}
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            aria-label={`Compare vehicles (${compareCount})`}
            title="Compare Vehicles"
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <GitCompareArrows className="w-4 h-4" />
            {compareCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Saved wishlist (${wishlistCount})`}
            title="Saved Wishlist"
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Contact K&A_AUTOS"
            title="Contact Us (W/A 0256436480 · Call 0200008582)"
            className="hidden sm:flex w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 items-center justify-center transition-colors cursor-pointer"
          >
            <Phone className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking('buy')}
            className="hidden sm:inline-flex items-center justify-center bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold px-4 py-2.5 min-h-[40px] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
          >
            Book Drive / Rent
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Sleek Search Strip */}
      {searchOpen && (
        <div className="bg-[#131822] border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              onSearchSubmit();
            }}
            className="max-w-[1280px] mx-auto px-3 sm:px-6 py-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <div className="relative flex items-center shrink-0">
              <select
                aria-label="Filter search by brand"
                value={searchBrand}
                onChange={(e) => onSearchChange(e.target.value, searchQuery)}
                className="w-full sm:w-44 appearance-none bg-[#0E1218] border border-white/15 rounded-lg pl-3.5 pr-8 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium text-slate-100 focus:outline-none focus:border-[#DC2626] cursor-pointer"
              >
                <option value="">All Brands</option>
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 pointer-events-none" />
            </div>

            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => onSearchChange(searchBrand, e.target.value)}
              placeholder="Search Mercedes-Benz, Geo Wagon, BMW, Honda, Hyundai..."
              className="flex-1 min-w-0 bg-[#0E1218] border border-white/15 rounded-lg px-3.5 py-2.5 min-h-[42px] text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#DC2626]"
            />

            <button
              type="submit"
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>Search Inventory</span>
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#131822] border-t border-white/10 px-3 py-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'buy-cars', label: 'Buy Cars' },
                { id: 'rent-cars', label: 'Rent Cars' },
                { id: 'used-cars', label: 'Used Cars' },
                { id: 'services', label: 'Services & Aza' },
                { id: 'offers', label: 'Offers' },
                { id: 'finance', label: 'Finance (GH₵)' },
                { id: 'about', label: 'About Us' },
                { id: 'blog', label: 'Blog' },
                { id: 'contact', label: 'Contact Us' },
              ] as { id: NavId; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectNav(item.id);
                }}
                className={`text-left px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold flex items-center ${
                  activeNav === item.id
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking('buy');
            }}
            className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold py-3 min-h-[44px] rounded-lg cursor-pointer"
          >
            Book Test Drive / Rent a Car
          </button>
        </div>
      )}
    </header>
  );
}
