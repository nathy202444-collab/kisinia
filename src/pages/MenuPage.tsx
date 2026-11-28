import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { MENU_CATEGORIES, formatTZS } from '../data/kisiniaData';
import { Language, TRANSLATIONS, getDishCopy } from '../i18n/translations';
import { CategoryId, MenuItem, PageRoute } from '../types';

interface MenuPageProps {
  menuItems: MenuItem[];
  language: Language;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenDishModal: (dish: MenuItem) => void;
  onQuickAdd: (dish: MenuItem) => void;
  onNavigate: (page: PageRoute) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  menuItems,
  language,
  selectedCategory,
  onSelectCategory,
  onOpenDishModal,
  onQuickAdd,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [specialsOnly, setSpecialsOnly] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const t = TRANSLATIONS[language];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSpecial = !specialsOnly || item.isSpecial;
      const q = searchQuery.trim().toLowerCase();
      const copy = getDishCopy(language, item);
      const matchesQuery =
        !q ||
        copy.name.toLowerCase().includes(q) ||
        copy.description.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q);
      return matchesCat && matchesSpecial && matchesQuery;
    });
  }, [menuItems, language, selectedCategory, specialsOnly, searchQuery]);

  const handleQuickAdd = (dish: MenuItem) => {
    onQuickAdd(dish);
    setJustAddedId(dish.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === dish.id ? null : curr));
    }, 1200);
  };

  return (
    <div className="bg-light-background">
      {/* Page Banner */}
      <section className="bg-espresso-brown text-warm-cream py-16 border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              {t.menuPage.eyebrow}
            </span>
            <h1 className="font-headline text-display-md text-warm-white">
              {t.menuPage.title}
            </h1>
            <p className="font-body text-body-lg text-warm-cream/85">
              {t.menuPage.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('order')}
            className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span className="font-body text-label-lg">{t.menuPage.goToWhatsapp}</span>
          </button>
        </div>
      </section>

      {/* Filters Toolbar */}
      <section className="bg-light-surface border-b border-light-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`px-4 py-2 rounded-sm text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-espresso-brown text-warm-white'
                  : 'bg-light-background text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              {t.menuPage.allDishes}
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-sm text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-espresso-brown text-warm-white'
                    : 'bg-light-background text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {t.categories[cat.id].name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <label className="relative flex-1 sm:w-64">
              <span className="sr-only">{t.menuPage.searchPlaceholder}</span>
              <span
                className="material-symbols-outlined text-light-outline absolute left-3 top-1/2 -translate-y-1/2 text-title-md"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.menuPage.searchPlaceholder}
                className="w-full pl-10 pr-3 py-2 rounded-sm border border-light-outline-variant bg-light-background text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <button
              type="button"
              onClick={() => setSpecialsOnly((prev) => !prev)}
              aria-pressed={specialsOnly}
              className={`px-4 py-2 rounded-sm text-label-lg border transition-colors cursor-pointer whitespace-nowrap ${
                specialsOnly
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-background text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              {t.menuPage.todaysSpecialsToggle}
            </button>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-section max-w-7xl mx-auto px-gutter-lg">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center border border-light-outline-variant bg-light-surface rounded-sm p-gutter-xl">
            <p className="font-headline text-headline-md text-light-on-surface">
              {t.menuPage.emptyTitle}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              {t.menuPage.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSpecialsOnly(false);
                onSelectCategory('all');
              }}
              className="mt-6 px-6 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg cursor-pointer"
            >
              {t.menuPage.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {filteredItems.map((dish) => {
              const categoryLabel = t.categories[dish.category].name;
              const copy = getDishCopy(language, dish);
              return (
                <article
                  key={dish.id}
                  className="flex flex-col justify-between h-full border-b border-light-outline-variant pb-gutter-lg"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden mb-gutter-md bg-light-surface-container">
                      <ResilientImage
                        src={dish.image}
                        alt={copy.name}
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          dish.availableToday ? 'hover:scale-105' : 'grayscale opacity-65'
                        }`}
                      />
                      {dish.isSpecial && dish.availableToday && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-light-primary text-light-on-primary font-body text-label-md uppercase">
                          {t.common.todaysSpecialBadge}
                        </span>
                      )}
                      {!dish.availableToday && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-espresso-brown text-warm-white font-body text-label-md uppercase">
                          {t.common.soldOutToday}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-body-sm text-light-secondary mb-1">
                      <span>{categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{copy.servingInfo}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-gutter-sm">
                      <h2 className="font-headline text-title-lg text-light-on-surface">
                        {copy.name}
                      </h2>
                      <span className="font-body text-title-md text-light-primary tabular-nums shrink-0">
                        {formatTZS(dish.price)}
                      </span>
                    </div>

                    <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                      {copy.description}
                    </p>
                  </div>

                  <footer className="pt-gutter-md flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {dish.spiceLevel ? `${t.common.spicePrefix}: ${dish.spiceLevel} · ` : ''}
                      ~{dish.prepMinutes}
                      {t.common.minutesShort} {t.common.prepPrefix}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!dish.availableToday}
                        onClick={() => handleQuickAdd(dish)}
                        className="px-3.5 py-2 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer text-label-lg whitespace-nowrap"
                      >
                        {justAddedId === dish.id ? t.common.added : t.common.quickAdd}
                      </button>
                      <button
                        type="button"
                        disabled={!dish.availableToday}
                        onClick={() => onOpenDishModal(dish)}
                        className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer text-label-lg whitespace-nowrap"
                      >
                        {t.common.order}
                      </button>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
