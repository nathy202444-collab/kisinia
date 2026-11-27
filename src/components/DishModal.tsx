import React, { useEffect, useState } from 'react';
import { formatTZS } from '../data/kisiniaData';
import { MenuItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToBasket: (dish: MenuItem, qty: number, notes: string) => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose, onAddToBasket }) => {
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState('');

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
            alt={dish.name}
            className="w-full h-56 object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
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
                {dish.name}
              </h3>
              <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                {dish.servingInfo} · ~{dish.prepMinutes} mins
              </p>
            </div>
            <span className="font-headline text-title-lg text-light-primary tabular-nums shrink-0">
              {formatTZS(dish.price)}
            </span>
          </div>

          <p className="text-body-sm text-light-on-surface-variant">
            {dish.description}
          </p>

          <div className="flex items-center justify-between border-y border-light-outline-variant py-gutter-sm">
            <span className="text-label-lg text-light-on-surface">Quantity</span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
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
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-sm border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container cursor-pointer transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-label-md text-light-on-surface">
              Special instructions (optional)
            </span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Extra kachumbari, medium spice"
              className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
            />
          </label>

          <button
            type="button"
            onClick={handleConfirm}
            className="w-full py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors font-body text-label-lg cursor-pointer flex items-center justify-between px-5"
          >
            <span>ADD TO BASKET</span>
            <span className="tabular-nums">{formatTZS(dish.price * qty)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
