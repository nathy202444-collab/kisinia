import React, { useState } from 'react';
import { KISINIA_IMAGES, MENU_CATEGORIES, formatTZS } from '../data/kisiniaData';
import { Language, TRANSLATIONS, getDishCopy } from '../i18n/translations';
import { CategoryId, MenuItem, OrderRecord, ReservationRecord } from '../types';

interface AdminPortalPageProps {
  menuItems: MenuItem[];
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  language: Language;
  onToggleAvailable: (id: string) => void;
  onToggleSpecial: (id: string) => void;
  onUpdatePrice: (id: string, newPrice: number) => void;
  onAddMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
  onResetMenu: () => void;
}

export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({
  menuItems,
  orders,
  reservations,
  language,
  onToggleAvailable,
  onToggleSpecial,
  onUpdatePrice,
  onAddMenuItem,
  onUpdateOrderStatus,
  onResetMenu,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'menu' | 'orders' | 'reservations'>('menu');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<CategoryId, 'all'>>('platters');
  const [newPrice, setNewPrice] = useState('35000');
  const [newServing, setNewServing] = useState('Serves 2–3');
  const [newDesc, setNewDesc] = useState('');

  const handleAddDish = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newPrice);
    if (!newName.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) return;
    const categoryImageMap: Record<Exclude<CategoryId, 'all'>, string> = {
      platters: KISINIA_IMAGES.platterMain,
      mbuzi: KISINIA_IMAGES.mbuzi,
      rice: KISINIA_IMAGES.pilau,
      grill: KISINIA_IMAGES.grill,
      drinks: KISINIA_IMAGES.drinks,
    };
    onAddMenuItem({
      name: newName.trim(),
      category: newCategory,
      price: parsedPrice,
      description: newDesc.trim() || 'Prepared fresh to order at Kisinia Dar es Salaam.',
      servingInfo: newServing.trim() || 'Standard portion',
      image: categoryImageMap[newCategory],
      isSpecial: false,
      availableToday: true,
      spiceLevel: 'Medium',
      prepMinutes: 20,
    });
    setNewName('');
    setNewDesc('');
  };

  return (
    <div className="bg-light-background min-h-[70vh]">
      <section className="bg-espresso-brown text-warm-cream py-12 border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              {t.adminPage.eyebrow}
            </span>
            <h1 className="font-headline text-display-md text-warm-white mt-1">
              {t.adminPage.title}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'menu', label: `${t.adminPage.tabMenu} (${menuItems.length})` },
              { id: 'orders', label: `${t.adminPage.tabOrders} (${orders.length})` },
              {
                id: 'reservations',
                label: `${t.adminPage.tabReservations} (${reservations.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as 'menu' | 'orders' | 'reservations')}
                className={`px-4 py-2 rounded-sm text-label-lg cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-deep-chocolate text-warm-cream border border-bronze/30 hover:bg-deep-chocolate/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section max-w-7xl mx-auto px-gutter-lg">
        {activeTab === 'menu' && (
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <p className="text-body-md text-light-on-surface-variant">
                {t.adminPage.menuHint}
              </p>
              <button
                type="button"
                onClick={onResetMenu}
                className="px-4 py-2 rounded-sm border border-light-outline text-label-lg text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                {t.adminPage.resetMenu}
              </button>
            </div>

            <div className="overflow-x-auto border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface text-label-md text-light-on-surface-variant uppercase">
                    <th className="py-3 px-4">{t.adminPage.colDish}</th>
                    <th className="py-3 px-4">{t.adminPage.colCategory}</th>
                    <th className="py-3 px-4">{t.adminPage.colPrice}</th>
                    <th className="py-3 px-4">{t.adminPage.colSpecial}</th>
                    <th className="py-3 px-4">{t.adminPage.colAvailable}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-body-sm">
                  {menuItems.map((item) => {
                    const copy = getDishCopy(language, item);
                    return (
                      <tr key={item.id} className="hover:bg-light-surface-container-low">
                        <td className="py-3 px-4">
                          <p className="font-headline text-title-md text-light-on-surface">
                            {copy.name}
                          </p>
                          <p className="text-light-on-surface-variant">{copy.servingInfo}</p>
                        </td>
                        <td className="py-3 px-4 text-light-on-surface-variant">
                          {t.categories[item.category].name}
                        </td>
                        <td className="py-3 px-4">
                          <input
                            type="number"
                            min={1000}
                            step={500}
                            aria-label={`Price for ${copy.name}`}
                            value={item.price}
                            onChange={(e) =>
                              onUpdatePrice(
                                item.id,
                                Math.max(1000, Number(e.target.value) || item.price)
                              )
                            }
                            className="w-32 rounded-sm border border-light-outline-variant bg-light-background px-2.5 py-1.5 tabular-nums font-mono text-mono-sm"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => onToggleSpecial(item.id)}
                            className={`px-3 py-1 rounded-sm text-label-md cursor-pointer ${
                              item.isSpecial
                                ? 'bg-light-primary text-light-on-primary'
                                : 'border border-light-outline-variant text-light-on-surface-variant'
                            }`}
                          >
                            {item.isSpecial ? t.adminPage.featured : t.adminPage.standard}
                          </button>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => onToggleAvailable(item.id)}
                            className={`px-3 py-1 rounded-sm text-label-md cursor-pointer ${
                              item.availableToday
                                ? 'bg-success text-on-success'
                                : 'bg-light-error-container text-light-on-error-container'
                            }`}
                          >
                            {item.availableToday ? t.adminPage.inStock : t.adminPage.soldOut}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Add New Dish Form */}
            <form
              onSubmit={handleAddDish}
              className="bg-light-surface border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                {t.adminPage.addDishHeading}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={t.adminPage.dishNamePlaceholder}
                  className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md"
                />
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as Exclude<CategoryId, 'all'>)
                  }
                  className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md"
                >
                  {MENU_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {t.categories[c.id].name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  required
                  min={1000}
                  step={500}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder={t.adminPage.pricePlaceholder}
                  className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md tabular-nums"
                />
                <input
                  type="text"
                  value={newServing}
                  onChange={(e) => setNewServing(e.target.value)}
                  placeholder={t.adminPage.servingPlaceholder}
                  className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-gutter-md">
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder={t.adminPage.descPlaceholder}
                  className="flex-1 rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-body-md"
                />
                <button
                  type="submit"
                  className="px-6 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg cursor-pointer whitespace-nowrap"
                >
                  {t.adminPage.addDishButton}
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="flex flex-col gap-gutter-md">
            {orders.length === 0 ? (
              <div className="border border-light-outline-variant bg-light-surface rounded-sm p-gutter-xl text-center">
                <p className="font-headline text-title-lg text-light-on-surface">
                  {t.adminPage.noOrdersTitle}
                </p>
                <p className="text-body-md text-light-on-surface-variant mt-1">
                  {t.adminPage.noOrdersSubtitle}
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <article
                  key={order.id}
                  className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2 text-mono-sm font-mono text-light-primary">
                      <span>{order.id}</span>
                      <span>·</span>
                      <span>{order.branchId === 'mlimani' ? 'Mlimani' : 'Goba'}</span>
                      <span>·</span>
                      <span>{t.orderPage.fulfillmentModes[order.fulfillment]}</span>
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {order.customerName} ({order.customerPhone})
                    </h2>
                    <p className="text-body-sm text-light-on-surface-variant">
                      {order.items
                        .map((i) => `${i.qty}× ${getDishCopy(language, i).name}`)
                        .join(', ')}{' '}
                      —{' '}
                      <strong className="text-light-on-surface tabular-nums">
                        {formatTZS(order.subtotal)}
                      </strong>
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant">
                      {order.addressOrTable} · {t.orderPage.paymentOptions[order.paymentMethod]}
                    </p>
                  </div>

                  <select
                    aria-label={`Status for order ${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      onUpdateOrderStatus(order.id, e.target.value as OrderRecord['status'])
                    }
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2 text-label-lg self-start md:self-auto"
                  >
                    <option value="Pending">{t.adminPage.statuses.Pending}</option>
                    <option value="Preparing">{t.adminPage.statuses.Preparing}</option>
                    <option value="Ready">{t.adminPage.statuses.Ready}</option>
                    <option value="Completed">{t.adminPage.statuses.Completed}</option>
                  </select>
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === 'reservations' && (
          <div className="flex flex-col gap-gutter-md">
            {reservations.length === 0 ? (
              <div className="border border-light-outline-variant bg-light-surface rounded-sm p-gutter-xl text-center">
                <p className="font-headline text-title-lg text-light-on-surface">
                  {t.adminPage.noResTitle}
                </p>
                <p className="text-body-md text-light-on-surface-variant mt-1">
                  {t.adminPage.noResSubtitle}
                </p>
              </div>
            ) : (
              reservations.map((res) => (
                <article
                  key={res.id}
                  className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-gutter-lg flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2 font-mono text-mono-sm text-light-primary">
                    <span>{res.id}</span>
                    <span>·</span>
                    <span>{res.branchId === 'mlimani' ? 'Mlimani' : 'Goba'}</span>
                    <span>·</span>
                    <span>
                      {res.date} {res.time}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {res.name} — {res.guests} {t.adminPage.guestsLabel} ({res.occasion})
                  </h2>
                  <p className="text-body-sm text-light-on-surface-variant">
                    {t.orderPage.waPhone}: {res.phone}
                    {res.notes ? ` · ${t.basket.notePrefix} ${res.notes}` : ''}
                  </p>
                </article>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
};
