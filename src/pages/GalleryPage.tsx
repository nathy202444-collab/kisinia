import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { GALLERY_PHOTOS } from '../data/kisiniaData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { GalleryPhoto, PageRoute } from '../types';

interface GalleryPageProps {
  language: Language;
  onNavigate: (page: PageRoute) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ language, onNavigate }) => {
  const [filter, setFilter] = useState<'all' | 'platters' | 'dining' | 'kitchen'>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const t = TRANSLATIONS[language];

  const visiblePhotos = useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="bg-light-background">
      {/* Header */}
      <section className="bg-espresso-brown text-warm-cream py-16 border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              @kisiniarestaurant
            </span>
            <h1 className="font-headline text-display-md text-warm-white">
              {t.galleryPage.title}
            </h1>
            <p className="font-body text-body-lg text-warm-cream/85">
              {t.galleryPage.subtitle}
            </p>
          </div>

          <a
            href="https://www.instagram.com/kisiniarestaurant/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-sm border border-warm-cream/55 text-warm-white hover:bg-deep-chocolate transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              photo_camera
            </span>
            <span className="font-body text-label-lg">{t.galleryPage.followOnIg}</span>
          </a>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-light-surface border-b border-light-outline-variant py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: t.galleryPage.tabs.all },
              { id: 'platters', label: t.galleryPage.tabs.platters },
              { id: 'dining', label: t.galleryPage.tabs.dining },
              { id: 'kitchen', label: t.galleryPage.tabs.kitchen },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setFilter(tab.id as 'all' | 'platters' | 'dining' | 'kitchen')
                }
                className={`px-4 py-2 rounded-sm text-label-lg cursor-pointer transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-espresso-brown text-warm-white'
                    : 'bg-light-background text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('order')}
            className="px-5 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg cursor-pointer transition-colors whitespace-nowrap"
          >
            {t.galleryPage.orderPlatter}
          </button>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-section max-w-7xl mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visiblePhotos.map((photo) => {
            const localized = t.galleryCaptions[photo.id] || {
              title: photo.title,
              categoryLabel: photo.categoryLabel,
              caption: photo.caption,
            };
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActivePhoto(photo)}
                className="group text-left flex flex-col border-b border-light-outline-variant pb-gutter-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container mb-gutter-sm">
                  <ResilientImage
                    src={photo.image}
                    alt={localized.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="font-body text-label-md text-light-primary uppercase tracking-wider">
                  {localized.categoryLabel}
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface mt-1 group-hover:text-light-primary transition-colors">
                  {localized.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  {localized.caption}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.galleryCaptions[activePhoto.id]?.title || activePhoto.title}
        >
          <div
            className="fixed inset-0 bg-espresso-brown/85 backdrop-blur-xs"
            onClick={() => setActivePhoto(null)}
          />
          <div className="relative z-10 max-w-3xl w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden shadow-2xl">
            <div className="relative">
              <ResilientImage
                src={activePhoto.image}
                alt={t.galleryCaptions[activePhoto.id]?.title || activePhoto.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label={t.common.close}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-espresso-brown/85 text-warm-white flex items-center justify-center cursor-pointer hover:bg-espresso-brown"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-gutter-lg">
              <span className="font-body text-label-md text-light-primary uppercase tracking-wider">
                {t.galleryCaptions[activePhoto.id]?.categoryLabel || activePhoto.categoryLabel}
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface mt-1">
                {t.galleryCaptions[activePhoto.id]?.title || activePhoto.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                {t.galleryCaptions[activePhoto.id]?.caption || activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
