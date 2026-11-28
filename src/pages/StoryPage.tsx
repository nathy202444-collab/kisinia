import React from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { KISINIA_IMAGES } from '../data/kisiniaData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { PageRoute } from '../types';

interface StoryPageProps {
  language: Language;
  onNavigate: (page: PageRoute) => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="bg-light-background">
      {/* Hero */}
      <section className="bg-espresso-brown text-warm-cream py-section-lg border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              {t.storyPage.eyebrow}
            </span>
            <h1 className="font-headline text-display-lg text-warm-white text-balance">
              {t.storyPage.title}
            </h1>
            <p className="font-body text-body-lg text-warm-cream/90 text-pretty">
              {t.storyPage.subtitle}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden">
              <ResilientImage
                src={KISINIA_IMAGES.interiorDining}
                alt="Kisinia Restaurant dining room"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl">
            <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
              {t.storyPage.pillarsEyebrow}
            </span>
            <h2 className="font-headline text-display-md text-light-on-surface mt-2">
              {t.storyPage.pillarsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {t.storyPage.pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-title-md text-light-primary">
                  {pillar.index}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen Craft Split */}
      <section className="py-section-lg max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <ResilientImage
            src={KISINIA_IMAGES.chefPrep}
            alt="Kisinia chef preparing a shared platter"
            className="w-full h-[380px] object-cover"
          />
          <ResilientImage
            src={KISINIA_IMAGES.platterMain}
            alt="Finished Kisinia shared tray"
            className="w-full h-[380px] object-cover sm:mt-8"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
            {t.storyPage.craftEyebrow}
          </span>
          <h2 className="font-headline text-display-md text-light-on-background">
            {t.storyPage.craftTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {t.storyPage.craftBody}
          </p>
          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg cursor-pointer transition-colors"
            >
              {t.common.exploreMenu}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('locations')}
              className="px-6 py-3 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container text-label-lg cursor-pointer transition-colors"
            >
              {t.storyPage.visitBranches}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
