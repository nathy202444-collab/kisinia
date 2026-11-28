import React, { useEffect } from 'react';
import { formatTZS } from '../data/kisiniaData';
import { Language, TRANSLATIONS, getDishCopy } from '../i18n/translations';
import { BasketItem } from '../types';

interface BasketDrawerProps {
  open: boolean;
  items: BasketItem[];
  language: Language;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onContinueToOrder: () => void;
  onBrowseMenu: () => void;
}

export const BasketDrawer: React.FC<BasketDrawerProps> = ({
  open,
  items,
  language,
  onClose,
  onUpdateQty,
  onContinueToOrder,
  onBrowseMenu,
}) => {
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.basket.title}
    >
      <div
        className="fixed inset-0 bg-espresso-brown/70 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 h-full w-full max-w-md bg-light-surface-container-lowest text-light-on-surface flex flex-col justify-between shadow-2xl">
        <div className="flex flex-col min-h-0 flex-1">
          <header className="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between shrink-0">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {t.basket.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div className="p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto flex-1">
            {items.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-gutter-md">
                <span className="material-symbols-outlined text-4xl text-light-outline" aria-hidden="true">
                  shopping_bag
                </span>
                <p className="text-body-md text-light-on-surface-variant">
                  {t.basket.emptyMessage}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBrowseMenu();
                  }}
                  className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg cursor-pointer transition-colors"
                >
                  {t.common.exploreMenu}
                </button>
              </div>
            ) : (
              items.map((item, idx) => {
                const localizedName = getDishCopy(language, item).name;
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className="flex items-start justify-between gap-3 border-b border-light-outline-variant pb-3"
                  >
                    <div className="min-w-0">
                      <p className="font-headline text-title-md text-light-on-surface">
                        {localizedName}
                      </p>
                      <p className="text-body-sm text-light-on-surface-variant tabular-nums">
                        {formatTZS(item.price)} × {item.qty}
                      </p>
                      {item.notes && (
                        <p className="text-body-sm text-light-secondary mt-1 italic">
                          {t.basket.notePrefix} {item.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label={`${t.modal.decreaseQty}: ${localizedName}`}
                        className="w-7 h-7 rounded-sm border border-light-outline-variant hover:bg-light-surface-container cursor-pointer flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="tabular-nums text-body-sm w-5 text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label={`${t.modal.increaseQty}: ${localizedName}`}
                        className="w-7 h-7 rounded-sm border border-light-outline-variant hover:bg-light-surface-container cursor-pointer flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <footer className="p-gutter-lg border-t border-light-outline-variant bg-light-surface flex flex-col gap-gutter-md shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-body-md text-light-on-surface-variant">
              {t.basket.subtotal}
            </span>
            <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
              {formatTZS(subtotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onContinueToOrder();
            }}
            className="w-full py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-center font-body text-label-lg cursor-pointer transition-colors"
          >
            {t.basket.continueOrder}
          </button>
        </footer>
      </div>
    </div>
  );
};
