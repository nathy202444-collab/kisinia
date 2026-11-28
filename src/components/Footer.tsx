import React from 'react';
import { KISINIA_IMAGES } from '../data/kisiniaData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { CategoryId, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (page: PageRoute, options?: { category?: CategoryId; anchor?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onChangeLanguage,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-deep-chocolate text-warm-cream border-t border-bronze/20">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ResilientImage
              src={KISINIA_IMAGES.logo}
              alt="Kisinia Logo"
              className="h-11 w-11 rounded-sm object-cover border border-bronze/40"
            />
            <div>
              <p className="font-headline text-title-lg text-soft-blush">Kisinia Restaurant</p>
              <p className="font-body text-body-sm text-warm-cream/70">Dar es Salaam, Tanzania</p>
            </div>
          </div>
          <p className="font-body text-body-sm text-warm-cream/80 text-pretty">
            {t.footer.tagline}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-3 py-1 rounded-sm text-label-md cursor-pointer transition-colors ${
                language === 'en'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-bronze/35 text-warm-cream/80 hover:text-warm-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('sw')}
              className={`px-3 py-1 rounded-sm text-label-md cursor-pointer transition-colors ${
                language === 'sw'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-bronze/35 text-warm-cream/80 hover:text-warm-white'
              }`}
            >
              Kiswahili
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-body text-label-lg text-soft-blush uppercase">
            {t.footer.quickLinks}
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            {t.nav.menu}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            {t.nav.story}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            {t.nav.gallery}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('locations')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            {t.nav.locations} &amp; {t.nav.contact}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="text-body-sm text-soft-blush hover:text-warm-white pt-2 cursor-pointer"
          >
            {t.footer.staffPortal}
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-body text-label-lg text-soft-blush uppercase">
            {t.footer.menuCategories}
          </h3>
          {(['platters', 'mbuzi', 'rice', 'grill', 'drinks'] as const).map((catId) => (
            <button
              key={catId}
              type="button"
              onClick={() => onNavigate('menu', { category: catId })}
              className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
            >
              {t.categories[catId].name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-body text-label-lg text-soft-blush uppercase">
            {t.footer.branchesSocial}
          </h3>
          <p className="text-body-sm text-warm-cream/80">
            <strong>Mlimani:</strong> {t.footer.mlimaniShort} · +255 685 919 313
          </p>
          <p className="text-body-sm text-warm-cream/80">
            <strong>Goba:</strong> {t.footer.gobaShort} · +255 685 919 313
          </p>
          <p className="text-body-sm text-warm-cream/70">{t.footer.hoursLine}</p>
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <a
              href="https://www.instagram.com/kisiniarestaurant/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-soft-blush hover:text-warm-white underline"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@kisiniarestaurant"
              target="_blank"
              rel="noopener noreferrer"
              className="text-body-sm text-soft-blush hover:text-warm-white underline"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-bronze/20 py-gutter-md px-gutter-lg max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-body-sm text-warm-cream/65">
        <p>{t.footer.copyright}</p>
        <p>{t.footer.sampleNote}</p>
      </div>
    </footer>
  );
};
