import React from 'react';
import { KISINIA_IMAGES } from '../data/kisiniaData';
import { CategoryId, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { category?: CategoryId; anchor?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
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
            Bring your people. We&apos;ll bring the flavour. Contemporary Tanzanian dining built around shared platters and warm hospitality.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-body text-label-lg text-soft-blush uppercase">Quick Links</h3>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Our Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => onNavigate('locations')}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Locations &amp; Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="text-body-sm text-soft-blush hover:text-warm-white pt-2 cursor-pointer"
          >
            Staff Admin Portal →
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-body text-label-lg text-soft-blush uppercase">Menu Categories</h3>
          <button
            type="button"
            onClick={() => onNavigate('menu', { category: 'platters' })}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Kisinia Platters
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu', { category: 'mbuzi' })}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Mbuzi Specials
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu', { category: 'rice' })}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Rice &amp; Special Meals
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu', { category: 'grill' })}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Grill &amp; BBQ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu', { category: 'drinks' })}
            className="text-body-sm text-warm-cream/80 hover:text-warm-white cursor-pointer"
          >
            Drinks &amp; Refreshments
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-body text-label-lg text-soft-blush uppercase">Branches &amp; Social</h3>
          <p className="text-body-sm text-warm-cream/80">
            <strong>Mlimani:</strong> Mlimani City area · +255 685 919 313
          </p>
          <p className="text-body-sm text-warm-cream/80">
            <strong>Goba:</strong> Goba Dangote · +255 685 919 313
          </p>
          <p className="text-body-sm text-warm-cream/70">
            Hours: Daily · 11:00 AM – 11:00 PM
          </p>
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
        <p>© 2026 Kisinia Restaurant · Dar es Salaam. All rights reserved.</p>
        <p>Sample prices &amp; branch details editable via Staff Admin Portal.</p>
      </div>
    </footer>
  );
};
