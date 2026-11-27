import React, { useState } from 'react';
import { KISINIA_IMAGES } from '../data/kisiniaData';
import { PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentPage: PageRoute;
  basketCount: number;
  onNavigate: (page: PageRoute, options?: { category?: string; anchor?: string }) => void;
  onOpenBasket: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  basketCount,
  onNavigate,
  onOpenBasket,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; page: PageRoute; anchor?: string }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Our Menu', page: 'menu' },
    { label: 'Our Story', page: 'story' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Locations', page: 'locations' },
    { label: 'Contact', page: 'locations', anchor: 'contact' },
  ];

  const handleNavClick = (page: PageRoute, anchor?: string) => {
    setMobileOpen(false);
    onNavigate(page, { anchor });
  };

  return (
    <>
      <header
        id="site-header"
        className="sticky top-0 z-40 bg-espresso-brown/95 backdrop-blur-sm border-b border-bronze/20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-gutter-sm shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-blush"
          >
            <ResilientImage
              src={KISINIA_IMAGES.logo}
              alt="Kisinia Restaurant Logo"
              className="h-11 w-11 rounded-sm object-cover border border-bronze/40"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-soft-blush tracking-tight whitespace-nowrap">
                Kisinia
              </span>
              <span className="font-body text-label-md text-warm-cream/70 uppercase tracking-widest whitespace-nowrap">
                Dar es Salaam
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-gutter-xl" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive =
                item.label === 'Contact'
                  ? false
                  : currentPage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.page, item.anchor)}
                  className={`font-body text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-soft-blush ${
                    isActive
                      ? 'text-soft-blush border-b border-terracotta'
                      : 'text-warm-cream/90 hover:text-soft-blush border-b border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenBasket}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-sm border border-bronze/35 text-warm-cream hover:bg-deep-chocolate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-blush"
              aria-label="Open order basket"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              <span
                id="nav-basket-count"
                className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-light-primary text-light-on-primary font-body text-label-md tabular-nums"
              >
                {basketCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('order')}
              className="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-blush"
            >
              <span className="font-body text-label-lg tracking-wider">ORDER NOW</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-warm-cream hover:bg-deep-chocolate cursor-pointer"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-espresso-brown/70"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-full bg-espresso-brown text-warm-cream p-gutter-lg flex flex-col gap-gutter-lg shadow-2xl">
            <div className="flex items-center justify-between border-b border-deep-chocolate pb-gutter-md">
              <span className="font-headline text-title-lg text-soft-blush">Kisinia Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center text-warm-cream hover:bg-deep-chocolate rounded-sm cursor-pointer"
                aria-label="Close navigation"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <nav className="flex flex-col gap-gutter-md">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.page, item.anchor)}
                  className={`text-left text-title-md py-1 cursor-pointer transition-colors ${
                    currentPage === item.page && item.label !== 'Contact'
                      ? 'text-soft-blush'
                      : 'text-warm-cream hover:text-soft-blush'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('order')}
                className="mt-4 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-center text-label-lg cursor-pointer"
              >
                ORDER NOW
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
