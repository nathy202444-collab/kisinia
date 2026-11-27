import React from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { KISINIA_IMAGES } from '../data/kisiniaData';
import { PageRoute } from '../types';

interface StoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({ onNavigate }) => {
  const pillars = [
    {
      index: '01.',
      title: 'The Shared Platter Tradition',
      copy: 'In Tanzania, the word kisinia speaks to abundance placed at the centre of the table. Rather than dividing dinner into isolated plates, we build generous trays meant for reaching across, passing warm flatbread, and lingering together.',
    },
    {
      index: '02.',
      title: 'Hardwood Fire & Coastal Spice',
      copy: 'Our grill masters start with slow-marinated local cuts seared over seasoned hardwood charcoal, paired with rice steamed in whole cardamom, cinnamon, and caramelized shallots.',
    },
    {
      index: '03.',
      title: 'Two Neighbourhood Homes in Dar',
      copy: 'From busy midday lunches near Mlimani City to open-air evening gatherings at Goba Dangote, both kitchens share one commitment: warm service, generous portions, and honest flavour.',
    },
  ];

  return (
    <div className="bg-light-background">
      {/* Hero */}
      <section className="bg-espresso-brown text-warm-cream py-section-lg border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              Our Story · Dar es Salaam
            </span>
            <h1 className="font-headline text-display-lg text-warm-white text-balance">
              OUR LOVE FOR GOOD FOOD BRINGS US TOGETHER.
            </h1>
            <p className="font-body text-body-lg text-warm-cream/90 text-pretty">
              Kisinia began with a straightforward belief: great Tanzanian hospitality happens around one generous table where everyone eats well and nobody rushes home.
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
              What Defines Kisinia
            </span>
            <h2 className="font-headline text-display-md text-light-on-surface mt-2">
              CRAFTED FOR CONVERSATION AND SECOND HELPINGS.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {pillars.map((pillar) => (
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
            From Fire to Table
          </span>
          <h2 className="font-headline text-display-md text-light-on-background">
            HONEST INGREDIENTS. UNHURRIED HOSPITALITY.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Every morning our prep teams press fresh passion fruit and tamarind, chop crisp tomatoes and red onions for kachumbari, and stoke the charcoal pits well before lunch service. Whether you dine in with ten friends or order a platter home for Friday night, the care stays identical.
          </p>
          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg cursor-pointer transition-colors"
            >
              EXPLORE THE MENU
            </button>
            <button
              type="button"
              onClick={() => onNavigate('locations')}
              className="px-6 py-3 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container text-label-lg cursor-pointer transition-colors"
            >
              VISIT OUR BRANCHES
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
