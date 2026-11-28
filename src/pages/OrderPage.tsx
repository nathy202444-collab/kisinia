import React, { useMemo, useState } from 'react';
import { BRANCHES, formatTZS } from '../data/kisiniaData';
import { Language, TRANSLATIONS, getDishCopy } from '../i18n/translations';
import { BasketItem, BranchId, MenuItem, OrderRecord, PageRoute } from '../types';

interface OrderPageProps {
  basket: BasketItem[];
  menuItems: MenuItem[];
  language: Language;
  selectedBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
  onUpdateQty: (index: number, delta: number) => void;
  onQuickAdd: (dish: MenuItem) => void;
  onClearBasket: () => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>) => OrderRecord;
  onNavigate: (page: PageRoute) => void;
}

export const OrderPage: React.FC<OrderPageProps> = ({
  basket,
  menuItems,
  language,
  selectedBranch,
  onSelectBranch,
  onUpdateQty,
  onQuickAdd,
  onClearBasket,
  onPlaceOrder,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const [fulfillment, setFulfillment] = useState<'Dine-in' | 'Pickup' | 'Delivery'>('Delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [addressOrTable, setAddressOrTable] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'Cash' | 'Mobile Money (M-Pesa / Tigo Pesa)' | 'Card at Branch'
  >('Mobile Money (M-Pesa / Tigo Pesa)');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const activeBranch = useMemo(
    () => BRANCHES.find((b) => b.id === selectedBranch) || BRANCHES[0],
    [selectedBranch]
  );

  const subtotal = useMemo(
    () => basket.reduce((sum, item) => sum + item.price * item.qty, 0),
    [basket]
  );

  const drinkSuggestions = useMemo(
    () => menuItems.filter((item) => item.category === 'drinks' && item.availableToday),
    [menuItems]
  );

  const whatsappMessage = useMemo(() => {
    const itemLines =
      basket.length > 0
        ? basket
            .map((item) => {
              const localizedName = getDishCopy(language, item).name;
              return `• ${item.qty}x ${localizedName} (${formatTZS(item.price * item.qty)})${
                item.notes ? ` — ${t.basket.notePrefix} ${item.notes}` : ''
              }`;
            })
            .join('\n')
        : `• ${t.orderPage.waNoItems}`;

    return [
      `${t.orderPage.waGreeting} (${activeBranch.shortName})!`,
      t.orderPage.waIntro,
      '',
      itemLines,
      '',
      `${t.orderPage.waSubtotal}: ${formatTZS(subtotal)}`,
      `${t.orderPage.waFulfillment}: ${t.orderPage.fulfillmentModes[fulfillment]}`,
      `${t.orderPage.waPayment}: ${t.orderPage.paymentOptions[paymentMethod]}`,
      customerName ? `${t.orderPage.waName}: ${customerName}` : '',
      customerPhone ? `${t.orderPage.waPhone}: ${customerPhone}` : '',
      addressOrTable
        ? `${
            fulfillment === 'Delivery'
              ? t.orderPage.waDeliveryArea
              : t.orderPage.waNotesTable
          }: ${addressOrTable}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [
    language,
    t,
    activeBranch.shortName,
    basket,
    subtotal,
    fulfillment,
    paymentMethod,
    customerName,
    customerPhone,
    addressOrTable,
  ]);

  const whatsappUrl = `https://wa.me/${activeBranch.whatsappDigits}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCopyMessage = () => {
    navigator.clipboard?.writeText(whatsappMessage);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (basket.length === 0) {
      setErrorMsg(t.orderPage.errEmptyBasket);
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg(t.orderPage.errMissingContact);
      return;
    }
    if (fulfillment === 'Delivery' && !addressOrTable.trim()) {
      setErrorMsg(t.orderPage.errMissingAddress);
      return;
    }
    const created = onPlaceOrder({
      branchId: selectedBranch,
      fulfillment,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      addressOrTable: addressOrTable.trim() || `${fulfillment} at ${activeBranch.shortName}`,
      paymentMethod,
      items: [...basket],
      subtotal,
    });
    setConfirmedOrder(created);
    onClearBasket();
  };

  return (
    <div className="bg-light-background">
      {/* Banner */}
      <section className="bg-espresso-brown text-warm-cream py-14 border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
              {t.orderPage.eyebrow}
            </span>
            <h1 className="font-headline text-display-md text-warm-white">
              {t.orderPage.title}
            </h1>
            <p className="font-body text-body-md text-warm-cream/85 max-w-2xl">
              {t.orderPage.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="px-5 py-2.5 rounded-sm border border-warm-cream/55 text-warm-white hover:bg-deep-chocolate text-label-lg cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            {t.orderPage.addMoreDishes}
          </button>
        </div>
      </section>

      <section className="py-section max-w-7xl mx-auto px-gutter-lg">
        {confirmedOrder ? (
          <div className="max-w-2xl mx-auto bg-light-surface-container-lowest border border-success/40 rounded-sm p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm text-success">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                check_circle
              </span>
              <div>
                <span className="font-mono text-mono-sm uppercase">
                  {t.orderPage.orderRefPrefix} {confirmedOrder.id}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {t.orderPage.orderLoggedTitle}{' '}
                  {confirmedOrder.branchId === 'mlimani' ? 'Kisinia Mlimani' : 'Kisinia Goba'}
                </h2>
              </div>
            </div>

            <div className="border-y border-light-outline-variant py-gutter-md flex flex-col gap-2 text-body-sm">
              {confirmedOrder.items.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="flex justify-between gap-4">
                  <span>
                    {item.qty}× {getDishCopy(language, item).name}
                  </span>
                  <span className="tabular-nums font-medium">
                    {formatTZS(item.price * item.qty)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-2 border-t border-light-outline-variant font-headline text-title-md text-light-on-surface">
                <span>{t.orderPage.sampleTotal}</span>
                <span className="tabular-nums">{formatTZS(confirmedOrder.subtotal)}</span>
              </div>
            </div>

            <p className="text-body-sm text-light-on-surface-variant">
              {t.orderPage.waFulfillment}:{' '}
              <strong>{t.orderPage.fulfillmentModes[confirmedOrder.fulfillment]}</strong> ·{' '}
              {t.orderPage.waPayment}:{' '}
              <strong>{t.orderPage.paymentOptions[confirmedOrder.paymentMethod]}</strong> ·{' '}
              {t.orderPage.waPhone}: <strong>{confirmedOrder.customerPhone}</strong>
            </p>

            <div className="flex flex-wrap gap-gutter-sm pt-2">
              <a
                href={`https://wa.me/255685919313?text=${encodeURIComponent(
                  language === 'sw'
                    ? `Habari Kisinia! Nathibitisha oda ${confirmedOrder.id} (${formatTZS(
                        confirmedOrder.subtotal
                      )}) kwa ${confirmedOrder.customerName} (${
                        t.orderPage.fulfillmentModes[confirmedOrder.fulfillment]
                      }).`
                    : `Hello Kisinia! Confirming order ${confirmedOrder.id} (${formatTZS(
                        confirmedOrder.subtotal
                      )}) for ${confirmedOrder.customerName} (${confirmedOrder.fulfillment}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>{t.orderPage.openInWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onNavigate('menu');
                }}
                className="px-6 py-3 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container text-label-lg cursor-pointer"
              >
                {t.orderPage.backToMenu}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Form */}
            <form
              onSubmit={handleConfirmOrder}
              className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-sm bg-light-error-container text-light-on-error-container text-body-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              {/* Step 1: Branch */}
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {t.orderPage.step1}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {BRANCHES.map((branch) => {
                    const active = selectedBranch === branch.id;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => onSelectBranch(branch.id)}
                        className={`p-4 rounded-sm border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-light-primary bg-light-surface'
                            : 'border-light-outline-variant bg-light-background hover:bg-light-surface-container-low'
                        }`}
                      >
                        <p className="font-headline text-title-md text-light-on-surface">
                          {branch.shortName}
                        </p>
                        <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                          {t.branches[branch.id].hours}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Fulfillment */}
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {t.orderPage.step2}
                </h2>
                <div className="grid grid-cols-3 gap-gutter-sm">
                  {(['Delivery', 'Pickup', 'Dine-in'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFulfillment(mode)}
                      className={`py-2.5 px-3 rounded-sm border text-label-lg transition-colors cursor-pointer ${
                        fulfillment === mode
                          ? 'bg-espresso-brown text-warm-white border-espresso-brown'
                          : 'bg-light-background text-light-on-surface border-light-outline-variant hover:bg-light-surface'
                      }`}
                    >
                      {t.orderPage.fulfillmentModes[mode]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Contact */}
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {t.orderPage.step3}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="text-label-md text-light-on-surface">
                      {t.orderPage.yourName}
                    </span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.orderPage.yourNamePlaceholder}
                      className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-label-md text-light-on-surface">
                      {t.orderPage.whatsappPhone}
                    </span>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+255 7XX XXX XXX"
                      className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="text-label-md text-light-on-surface">
                    {fulfillment === 'Delivery'
                      ? t.orderPage.deliveryLocationLabel
                      : fulfillment === 'Dine-in'
                      ? t.orderPage.dineInLocationLabel
                      : t.orderPage.pickupLocationLabel}
                  </span>
                  <input
                    type="text"
                    value={addressOrTable}
                    onChange={(e) => setAddressOrTable(e.target.value)}
                    placeholder={
                      fulfillment === 'Delivery'
                        ? t.orderPage.deliveryPlaceholder
                        : t.orderPage.dineInPlaceholder
                    }
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-label-md text-light-on-surface">
                    {t.orderPage.paymentPref}
                  </span>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value as
                          | 'Cash'
                          | 'Mobile Money (M-Pesa / Tigo Pesa)'
                          | 'Card at Branch'
                      )
                    }
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md"
                  >
                    <option value="Mobile Money (M-Pesa / Tigo Pesa)">
                      {t.orderPage.paymentOptions['Mobile Money (M-Pesa / Tigo Pesa)']}
                    </option>
                    <option value="Cash">{t.orderPage.paymentOptions.Cash}</option>
                    <option value="Card at Branch">
                      {t.orderPage.paymentOptions['Card at Branch']}
                    </option>
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors text-label-lg"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>{t.orderPage.sendViaWhatsapp}</span>
                </a>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container transition-colors text-label-lg cursor-pointer"
                >
                  {t.orderPage.confirmAndLog}
                </button>
              </div>
            </form>

            {/* Right: Live Basket & Message Preview */}
            <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    {t.basket.title}
                  </h2>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {basket.reduce((s, i) => s + i.qty, 0)} {t.orderPage.itemsCount}
                  </span>
                </div>

                {basket.length === 0 ? (
                  <p className="text-body-sm text-light-on-surface-variant py-4">
                    {t.orderPage.emptyBasketMsg}
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {basket.map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-3"
                      >
                        <div>
                          <p className="font-headline text-title-md text-light-on-surface">
                            {getDishCopy(language, item).name}
                          </p>
                          <p className="text-body-sm text-light-on-surface-variant tabular-nums">
                            {formatTZS(item.price)} × {item.qty}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            className="w-7 h-7 rounded-sm border border-light-outline-variant bg-light-background cursor-pointer"
                          >
                            -
                          </button>
                          <span className="tabular-nums text-body-sm w-4 text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            className="w-7 h-7 rounded-sm border border-light-outline-variant bg-light-background cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-body-md text-light-on-surface-variant">
                    {t.basket.subtotal}
                  </span>
                  <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                    {formatTZS(subtotal)}
                  </span>
                </div>

                {drinkSuggestions.length > 0 && (
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <p className="text-label-md text-light-secondary uppercase tracking-wider mb-2">
                      {t.orderPage.addDrinkTitle}
                    </p>
                    <div className="flex flex-col gap-2">
                      {drinkSuggestions.map((drink) => (
                        <div
                          key={drink.id}
                          className="flex items-center justify-between gap-2 text-body-sm"
                        >
                          <span className="text-light-on-surface">
                            {getDishCopy(language, drink).name}
                          </span>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(drink)}
                            className="px-3 py-1 rounded-sm border border-light-outline text-label-md hover:bg-light-surface-container-high cursor-pointer tabular-nums shrink-0"
                          >
                            + {formatTZS(drink.price)}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-deep-chocolate text-warm-cream rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-title-md text-soft-blush">
                    {t.orderPage.previewTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="text-label-md text-warm-cream hover:text-soft-blush underline cursor-pointer"
                  >
                    {copied ? t.orderPage.copied : t.orderPage.copyText}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-mono text-mono-sm text-warm-cream/90 bg-espresso-brown/70 p-3 rounded-sm border border-bronze/25">
                  {whatsappMessage}
                </pre>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};
