import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/desk-living', label: 'Desk & Living' },
  { to: '/about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const { cartCount, wishlistCount, setCartOpen, setSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden -ml-2 p-2.5 text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors rounded-md"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="font-serif text-[26px] leading-none tracking-[-0.02em] text-[#1F1E1C] whitespace-nowrap shrink-0"
          >
            Nestora
          </Link>
        </div>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#6E6A63]" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1E1C] ${
                  isActive
                    ? 'text-[#1F1E1C] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-[#4A5D4E]'
                    : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Search, Wishlist, Cart controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="p-2.5 text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors rounded-md whitespace-nowrap shrink-0"
            aria-label="Search catalog"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <Link
            to="/wishlist"
            className="relative p-2.5 text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors rounded-md whitespace-nowrap shrink-0 flex items-center gap-1"
            aria-label={`Saved items (${wishlistCount})`}
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {wishlistCount > 0 && (
              <span className="text-[11px] font-semibold tabular-nums text-[#4A5D4E]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 text-[#1F1E1C] hover:text-[#4A5D4E] transition-colors rounded-md whitespace-nowrap shrink-0 flex items-center gap-1.5"
            aria-label={`Open shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            <span
              className={`min-w-[20px] h-5 px-1.5 inline-flex items-center justify-center text-[11px] font-semibold tabular-nums rounded-full transition-colors ${
                cartCount > 0
                  ? 'bg-[#4A5D4E] text-[#FFFFFF]'
                  : 'bg-[#E6E1D6] text-[#1F1E1C]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E1D6] bg-[#F8F6F1] animate-fade-in">
          <nav className="px-5 py-4 flex flex-col divide-y divide-[#E6E1D6]" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 text-[15px] font-medium transition-colors ${
                    isActive ? 'text-[#4A5D4E]' : 'text-[#1F1E1C]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 text-[15px] font-medium text-[#1F1E1C] flex items-center justify-between"
            >
              <span>Saved Items</span>
              <span className="text-sm text-[#6E6A63] tabular-nums">{wishlistCount}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
