import React from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  BRANCHES,
  KISINIA_IMAGES,
  MENU_CATEGORIES,
  formatTZS,
} from '../data/kisiniaData';
import { BranchId, CategoryId, MenuItem, PageRoute } from '../types';

interface HomePageProps {
  menuItems: MenuItem[];
  onNavigate: (
    page: PageRoute,
    options?: { category?: CategoryId; branch?: BranchId; anchor?: string }
  ) => void;
  onOpenDishModal: (dish: MenuItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  menuItems,
  onNavigate,
  onOpenDishModal,
}) => {
  const todaysSpecials = menuItems
    .filter((item) => item.isSpecial && item.availableToday)
    .slice(0, 3);

  const displayedSpecials =
    todaysSpecials.length > 0 ? todaysSpecials : menuItems.slice(0, 3);

  return (
    <>
      {/* SECTION A: HERO EXPERIENCE */}
      <section className="relative min-h-[780px] bg-espresso-brown text-warm-cream overflow-hidden flex items-end">
        <ResilientImage
          src={KISINIA_IMAGES.logo}
          alt="Kisinia Restaurant wooden sign logo"
          className="hero-zoom absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-brown via-espresso-brown/75 to-espresso-brown/35" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <p className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              KISINIA RESTAURANT · DAR ES SALAAM
            </p>
            <h1 className="font-headline text-display-lg text-warm-white text-balance">
              Bring Your People. We&apos;ll Bring The Flavour.
            </h1>
            <p className="font-body text-body-lg text-warm-cream/90 max-w-prose text-pretty">
              Discover memorable flavours, beautiful food and moments worth sharing at Kisinia.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span className="font-body text-label-lg tracking-wider">
                  EXPLORE OUR MENU
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('order')}
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm border border-warm-cream/55 bg-espresso-brown/70 text-warm-white hover:bg-deep-chocolate transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span className="font-body text-label-lg tracking-wider">
                  ORDER ON WHATSAPP
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end flex flex-col items-start lg:items-end gap-gutter-xs border-l-0 lg:border-l border-bronze/45 lg:pl-gutter-lg">
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              Two Locations
            </span>
            <p className="font-body text-title-md text-warm-cream">
              MLIMANI CITY · GOBA DANGOTE
            </p>
            <p className="font-body text-body-sm text-warm-cream/80">
              Dine-in · Pickup · Delivery
            </p>
          </div>
        </div>
      </section>

      {/* SECTION B: SIGNATURE KISINIA EXPERIENCE (Warm Cream Editorial Spread) */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 grid grid-cols-12 gap-gutter-md items-start">
            <div className="col-span-12 sm:col-span-7 overflow-hidden">
              <ResilientImage
                src={KISINIA_IMAGES.platterMain}
                alt="Kisinia shared platter with grilled meats, pilau, chips, and kachumbari"
                className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="col-span-12 sm:col-span-5 flex flex-col gap-gutter-md sm:pt-gutter-xl">
              <div className="overflow-hidden">
                <ResilientImage
                  src={KISINIA_IMAGES.woodenTray}
                  alt="Kisinia wooden tray platter with nyama choma and accompaniments"
                  className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden">
                <ResilientImage
                  src={KISINIA_IMAGES.pilau}
                  alt="Fragrant East African pilau rice"
                  className="w-full h-[180px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:pl-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-px bg-light-primary" />
              <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
                Signature Experience
              </span>
            </div>
            <h2 className="font-headline text-display-md text-light-on-surface text-balance">
              ONE TABLE. MANY FLAVOURS.
            </h2>
            <p className="font-headline text-title-lg text-light-secondary">
              Good food tastes even better when shared.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              At Kisinia, the centrepiece is the shared platter—crafted to bring colleagues, friends, and families around one generous table. From tender charcoal-grilled goat to aromatic coastal pilau, every plate is built for conversation and second helpings.
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant italic">
              Editable proposal note: Signature platter selections can be tailored once official branch menus are confirmed.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="font-body text-label-lg">DISCOVER THE MENU</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: EXPLORE OUR MENU (Borderless Editorial Strip) */}
      <section className="bg-light-background py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
                Explore Our Menu
              </span>
              <h2 className="font-headline text-display-md text-light-on-background">
                Something Delicious Awaits.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Explore the flavours that bring people together.
              </p>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
              Provisional categories inspired by Kisinia&apos;s public social content (editable).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-lg items-stretch">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onNavigate('menu', { category: category.id })}
                className="group flex flex-col h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="pt-gutter-md flex flex-col justify-between flex-1 gap-gutter-xs">
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                      {category.shortName}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      {category.description}
                    </p>
                  </div>
                  <span className="font-body text-label-md text-light-primary inline-flex items-center gap-1 pt-1">
                    Explore
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-center pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('menu', { category: 'all' })}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-outline text-light-on-background hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span className="font-body text-label-lg">VIEW FULL MENU</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION D: TODAY'S MENU (Deep Chocolate Editorial Band) */}
      <section className="bg-deep-chocolate text-warm-cream py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-bronze/25 pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
                Today&apos;s Menu · Sample Specials
              </span>
              <h2 className="font-headline text-display-md text-warm-white">
                FRESH FROM OUR KITCHEN.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-gutter-xs text-soft-blush hover:text-warm-white transition-colors cursor-pointer self-start md:self-auto"
            >
              <span className="font-body text-label-lg">SEE ALL SPECIALS</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {displayedSpecials.map((dish) => (
              <article
                key={dish.id}
                className="flex flex-col justify-between h-full border-b border-bronze/25 pb-gutter-lg"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden mb-gutter-md">
                    <ResilientImage
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-light-primary text-light-on-primary font-body text-label-md uppercase">
                      TODAY&apos;S SPECIAL
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-headline text-title-lg text-warm-white">
                      {dish.name}
                    </h3>
                    <span className="font-body text-title-md text-soft-blush tabular-nums shrink-0">
                      {formatTZS(dish.price)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-warm-cream/80 mt-2">
                    {dish.description}
                  </p>
                </div>

                <footer className="pt-gutter-md flex items-center justify-between">
                  <span className="font-body text-label-md text-soft-blush">
                    Available today
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDishModal(dish)}
                    className="px-5 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    <span className="font-body text-label-lg">Order</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: THE KISINIA ATMOSPHERE */}
      <section className="bg-light-background py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
                @kisiniarestaurant
              </span>
              <h2 className="font-headline text-display-md text-light-on-background">
                MORE THAN A MEAL. IT&apos;S A MOMENT.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-sm border border-light-outline text-light-on-background hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_library
                </span>
                <span className="font-body text-label-lg">VIEW FULL GALLERY</span>
              </button>
              <a
                href="https://www.instagram.com/kisiniarestaurant/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-sm border border-light-outline text-light-on-background hover:bg-light-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
                <span className="font-body text-label-lg">FOLLOW KISINIA ON INSTAGRAM</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-7 overflow-hidden">
              <ResilientImage
                src={KISINIA_IMAGES.interiorDining}
                alt="Kisinia warm evening dining room"
                className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-gutter-md">
              <div className="overflow-hidden">
                <ResilientImage
                  src={KISINIA_IMAGES.chefPrep}
                  alt="Chef plating grilled meats"
                  className="w-full h-[232px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden">
                <ResilientImage
                  src={KISINIA_IMAGES.grill}
                  alt="Charcoal grill flames"
                  className="w-full h-[232px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden">
                <ResilientImage
                  src={KISINIA_IMAGES.woodenTray}
                  alt="Kisinia shared tray"
                  className="w-full h-[232px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden">
                <ResilientImage
                  src={KISINIA_IMAGES.drinks}
                  alt="Fresh tropical juices"
                  className="w-full h-[232px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F: THE KISINIA STORY */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-px bg-light-primary" />
              <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
                Our Story
              </span>
            </div>
            <h2 className="font-headline text-display-md text-light-on-surface text-balance">
              OUR LOVE FOR GOOD FOOD BRINGS US TOGETHER.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Kisinia was created around a simple Tanzanian truth: the best meals are unhurried, generous, and shared with the people who matter. Our kitchens in Dar es Salaam focus on honest fire-grilled meats, comforting rice dishes, and genuine warmth at every table.
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant italic">
              Editable story placeholder — ready for verified founding milestones and owner notes.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container-high transition-colors cursor-pointer"
              >
                <span className="font-body text-label-lg">DISCOVER OUR STORY</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="overflow-hidden">
              <ResilientImage
                src={KISINIA_IMAGES.chefPrep}
                alt="Kisinia kitchen preparation"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="overflow-hidden sm:mt-10">
              <ResilientImage
                src={KISINIA_IMAGES.branchGoba}
                alt="Kisinia evening courtyard hospitality"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G: FIND YOUR KISINIA */}
      <section className="bg-light-background py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg">
            <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
              Find Your Kisinia
            </span>
            <h2 className="font-headline text-display-md text-light-on-background">
              YOUR TABLE IS WAITING.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {BRANCHES.map((branch) => (
              <article
                key={branch.id}
                className="flex flex-col justify-between border-b border-light-outline-variant pb-gutter-lg"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden mb-gutter-md">
                    <ResilientImage
                      src={branch.image}
                      alt={branch.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
                      {branch.locationNumber}
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {branch.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {branch.area}
                    </p>
                    <div className="pt-gutter-sm mt-gutter-xs border-t border-light-outline-variant flex flex-col gap-1 text-body-sm text-light-on-surface-variant">
                      <p>
                        <strong className="text-light-on-surface">Address:</strong>{' '}
                        {branch.address}
                      </p>
                      <p>
                        <strong className="text-light-on-surface">Hours:</strong>{' '}
                        {branch.hours}
                      </p>
                      <p>
                        <strong className="text-light-on-surface">WhatsApp:</strong>{' '}
                        {branch.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                </div>

                <footer className="pt-gutter-md flex flex-wrap gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onNavigate('order', { branch: branch.id })}
                    className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span className="font-body text-label-lg">
                      WhatsApp {branch.id === 'mlimani' ? 'Mlimani' : 'Goba'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('locations', { branch: branch.id })}
                    className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      directions
                    </span>
                    <span className="font-body text-label-lg">Directions</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H: FINAL CALL TO ACTION */}
      <section className="relative bg-espresso-brown text-warm-white py-section-lg overflow-hidden">
        <ResilientImage
          src={KISINIA_IMAGES.signatureTable}
          alt="Shared Kisinia dining experience"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
          <h2 className="font-headline text-display-lg text-warm-white text-balance">
            GOOD FOOD IS BETTER TOGETHER.
          </h2>
          <p className="font-body text-body-lg text-warm-cream/90">
            Make your next meal a Kisinia experience.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-7 py-3 rounded-sm border border-warm-cream/60 text-warm-white hover:bg-deep-chocolate transition-colors cursor-pointer"
            >
              <span className="font-body text-label-lg">EXPLORE THE MENU</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('order')}
              className="px-7 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors cursor-pointer"
            >
              <span className="font-body text-label-lg">ORDER NOW</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
