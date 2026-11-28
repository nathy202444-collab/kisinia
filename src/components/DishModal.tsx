import React, { useEffect, useState } from 'react';
import { formatTZS } from '../data/kisiniaData';
import { Language, TRANSLATIONS, getDishCopy } from '../i18n/translations';
import { MenuItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface DishModalProps {
  dish: MenuItem | null;
  language: Language;
  onClose: () => void;
  onAddToBasket: (dish: MenuItem, qty: number, notes: string) => void;
}

export const DishModal: React.FC<DishModalProps> = ({
  dish,
  language,
  onClose,
  onAddToBasket,
}) => {
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');
  const t = TRANSLATIONS[language];

  useEffect(() => {
    setQty(1);
    setNotes('');
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const copy = getDishCopy(language, dish);

  const handleConfirm = () => {
    onAddToBasket(dish, qty, notes.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dish-name"
    >
      <div
        className="fixed inset-0 bg-espresso-brown/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-0 max-w-lg w-full overflow-hidden shadow-2xl">
        <div className="relative">
          <ResilientImage
            src={dish.image}
            alt={copy.name}
            className="w-full h-56 object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-espresso-brown/85 text-warm-white flex items-center justify-center cursor-pointer hover:bg-espresso-brown transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 id="modal-dish-name" className="font-headline text-headline-md text-light-on-surface">
                {copy.name}
              </h3>
              <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                {copy.servingInfo} · ~{dish.prepMinutes} {t.modal.servingPrep}
              </p>
            </div>
            <span className="font-headline text-title-lg text-light-primary tabular-nums shrink-0">
              {formatTZS(dish.price)}
            </span>
          </div>

          <p className="text-body-sm text-light-on-surface-variant">{copy.description}</p>

          <div className="flex items-center justify-between border-y border-light-outline-variant py-gutter-sm">
            <span className="text-label-lg text-light-on-surface">{t.modal.quantity}</span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                aria-label={t.modal.decreaseQty}
                className="w-9 h-9 rounded-sm border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container cursor-pointer transition-colors"
              >
                -
              </button>
              <span className="w-8 text-center font-body text-title-md tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((prev) => prev + 1)}
                aria-label={t.modal.increaseQty}
                className="w-9 h-9 rounded-sm border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container cursor-pointer transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-label-md text-light-on-surface">
              {t.modal.specialInstructions}
            </span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.modal.instructionsPlaceholder}
              className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
            />
          </label>

          <button
            type="button"
            onClick={handleConfirm}
            className="w-full py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors font-body text-label-lg cursor-pointer flex items-center justify-between px-5"
          >
            <span>{t.modal.addToBasket}</span>
            <span className="tabular-nums">{formatTZS(dish.price * qty)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
