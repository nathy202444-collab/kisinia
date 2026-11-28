import React, { useState } from 'react';
import { KISINIA_IMAGES } from '../data/kisiniaData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentPage: PageRoute;
  basketCount: number;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (page: PageRoute, options?: { category?: string; anchor?: string }) => void;
  onOpenBasket: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  basketCount,
  language,
  onChangeLanguage,
  onNavigate,
  onOpenBasket,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navItems: { label: string; page: PageRoute; anchor?: string }[] = [
    { label: t.nav.home, page: 'home' },
    { label: t.nav.menu, page: 'menu' },
    { label: t.nav.story, page: 'story' },
    { label: t.nav.gallery, page: 'gallery' },
    { label: t.nav.locations, page: 'locations' },
    { label: t.nav.contact, page: 'locations', anchor: 'contact' },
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
                {t.common.brandSubtitle}
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-gutter-lg xl:gap-gutter-xl" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive =
                item.label === t.nav.contact
                  ? false
                  : currentPage === item.page;
              return (
                <button
                  key={`${item.page}-${item.anchor || 'main'}`}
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
            {/* Language Switcher: EN / SW */}
            <div
              role="group"
              aria-label={t.common.languageLabel}
              className="inline-flex items-center rounded-sm border border-bronze/35 bg-deep-chocolate/70 p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1.5 rounded-sm font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-warm-cream/80 hover:text-warm-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('sw')}
                aria-pressed={language === 'sw'}
                className={`px-2.5 py-1.5 rounded-sm font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                  language === 'sw'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-warm-cream/80 hover:text-warm-white'
                }`}
              >
                SW
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenBasket}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-sm border border-bronze/35 text-warm-cream hover:bg-deep-chocolate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-blush"
              aria-label={t.nav.openBasketAria}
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
              className="hidden sm:inline-flex items-center justify-center px-5 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-blush"
            >
              <span className="font-body text-label-lg tracking-wider">{t.common.orderNow}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-warm-cream hover:bg-deep-chocolate cursor-pointer"
              aria-label={t.nav.openMenuAria}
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
              <span className="font-headline text-title-lg text-soft-blush">
                {t.nav.mobileMenuTitle}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center text-warm-cream hover:bg-deep-chocolate rounded-sm cursor-pointer"
                aria-label={t.nav.closeMenuAria}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-deep-chocolate pb-gutter-md">
              <span className="text-body-sm text-warm-cream/80">{t.common.languageLabel}</span>
              <div className="inline-flex items-center rounded-sm border border-bronze/35 bg-deep-chocolate p-0.5">
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`px-3 py-1 rounded-sm text-label-md cursor-pointer ${
                    language === 'en'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-warm-cream/80'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('sw')}
                  className={`px-3 py-1 rounded-sm text-label-md cursor-pointer ${
                    language === 'sw'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-warm-cream/80'
                  }`}
                >
                  Kiswahili
                </button>
              </div>
            </div>

            <nav className="flex flex-col gap-gutter-md">
              {navItems.map((item) => (
                <button
                  key={`${item.page}-${item.anchor || 'mobile'}`}
                  type="button"
                  onClick={() => handleNavClick(item.page, item.anchor)}
                  className={`text-left text-title-md py-1 cursor-pointer transition-colors ${
                    currentPage === item.page && item.label !== t.nav.contact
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
                {t.common.orderNow}
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
