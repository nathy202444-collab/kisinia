import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { BRANCHES } from '../data/kisiniaData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { BranchId, PageRoute, ReservationRecord } from '../types';

interface LocationsPageProps {
  language: Language;
  selectedBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
  onNavigate: (page: PageRoute, options?: { branch?: BranchId }) => void;
  onCreateReservation: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;
}

export const LocationsPage: React.FC<LocationsPageProps> = ({
  language,
  selectedBranch,
  onSelectBranch,
  onNavigate,
  onCreateReservation,
}) => {
  const t = TRANSLATIONS[language];
  const [branchId, setBranchId] = useState<BranchId>(selectedBranch);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(4);
  const [occasion, setOccasion] = useState(t.locationsPage.occasions[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyAddress = (branchIdVal: string, address: string) => {
    navigator.clipboard?.writeText(address);
    setCopiedId(branchIdVal);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !phone.trim() || !date) {
      setErrorMsg(t.locationsPage.formError);
      return;
    }
    const created = onCreateReservation({
      branchId,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      occasion,
      notes: notes.trim(),
    });
    setConfirmedReservation(created);
    setName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div className="bg-light-background">
      {/* Header */}
      <section className="bg-espresso-brown text-warm-cream py-16 border-b border-bronze/25">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-body text-label-md text-soft-blush uppercase tracking-widest">
            {t.locationsPage.eyebrow}
          </span>
          <h1 className="font-headline text-display-md text-warm-white">
            {t.locationsPage.title}
          </h1>
          <p className="font-body text-body-lg text-warm-cream/85 max-w-2xl">
            {t.locationsPage.subtitle}
          </p>
        </div>
      </section>

      {/* Branch Cards */}
      <section className="py-section max-w-7xl mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {BRANCHES.map((branch) => {
            const branchCopy = t.branches[branch.id];
            return (
              <article
                key={branch.id}
                className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={branch.image}
                      alt={branch.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div>
                      <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
                        {branchCopy.locationNumber}
                      </span>
                      <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
                        {branch.title}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {branchCopy.area}
                      </p>
                    </div>

                    <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-2 text-body-sm text-light-on-surface-variant">
                      <p>
                        <strong className="text-light-on-surface">
                          {t.home.addressLabel}
                        </strong>{' '}
                        {branch.address}
                      </p>
                      <p>
                        <strong className="text-light-on-surface">
                          {t.home.hoursLabel}
                        </strong>{' '}
                        {branchCopy.hours}
                      </p>
                      <p>
                        <strong className="text-light-on-surface">
                          {t.home.whatsappLabel}
                        </strong>{' '}
                        {branch.whatsappDisplay}
                      </p>
                      <p>
                        <strong className="text-light-on-surface">
                          {t.locationsPage.emailLabel}
                        </strong>{' '}
                        {branch.email}
                      </p>
                      <p className="font-mono text-mono-sm text-light-outline">
                        {t.locationsPage.coordinatesLabel} {branch.coordinatesLabel}
                      </p>
                    </div>

                    <ul className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-1.5 text-body-sm text-light-on-surface-variant">
                      {branchCopy.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span className="text-light-primary font-bold">·</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="px-gutter-lg pb-gutter-lg flex flex-wrap gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectBranch(branch.id);
                      onNavigate('order', { branch: branch.id });
                    }}
                    className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span className="font-body text-label-lg">
                      {t.locationsPage.orderForBranch} {branch.shortName}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyAddress(branch.id, branch.address)}
                    className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      content_copy
                    </span>
                    <span className="font-body text-label-lg">
                      {copiedId === branch.id
                        ? t.common.addressCopied
                        : t.common.copyAddress}
                    </span>
                  </button>

                  <a
                    href={`https://maps.google.com/?q=${branch.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      directions
                    </span>
                    <span className="font-body text-label-lg">{t.common.openMaps}</span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contact & Table Reservation Section */}
      <section
        id="contact"
        className="bg-light-surface py-section-lg border-t border-light-outline-variant"
      >
        <div className="max-w-4xl mx-auto px-gutter-lg">
          <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
            <span className="font-body text-label-md text-light-primary uppercase tracking-widest">
              {t.locationsPage.reserveEyebrow}
            </span>
            <h2 className="font-headline text-display-md text-light-on-surface">
              {t.locationsPage.reserveTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.locationsPage.reserveSubtitle}
            </p>
          </div>

          {confirmedReservation ? (
            <div className="bg-light-surface-container-lowest border border-success/40 rounded-sm p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm text-success">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  check_circle
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {t.locationsPage.receivedTitle}
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {language === 'sw' ? (
                  <>
                    Asante, <strong className="text-light-on-surface">{confirmedReservation.name}</strong>. Ombi lako la meza ya{' '}
                    <strong className="text-light-on-surface">wageni {confirmedReservation.guests}</strong> katika{' '}
                    <strong className="text-light-on-surface">
                      {confirmedReservation.branchId === 'mlimani' ? 'Kisinia Mlimani' : 'Kisinia Goba'}
                    </strong>{' '}
                    tarehe {confirmedReservation.date} saa {confirmedReservation.time} limehifadhiwa (Namba: {confirmedReservation.id}).
                  </>
                ) : (
                  <>
                    Thank you, <strong className="text-light-on-surface">{confirmedReservation.name}</strong>. Your reservation request for{' '}
                    <strong className="text-light-on-surface">{confirmedReservation.guests} guests</strong> at{' '}
                    <strong className="text-light-on-surface">
                      {confirmedReservation.branchId === 'mlimani' ? 'Kisinia Mlimani' : 'Kisinia Goba'}
                    </strong>{' '}
                    on {confirmedReservation.date} at {confirmedReservation.time} has been logged (Ref: {confirmedReservation.id}).
                  </>
                )}
              </p>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <a
                  href={`https://wa.me/255685919313?text=${encodeURIComponent(
                    language === 'sw'
                      ? `Habari Kisinia! Nimetuma ombi la meza ${confirmedReservation.id} kwa wageni ${confirmedReservation.guests} katika tawi la ${
                          confirmedReservation.branchId === 'mlimani' ? 'Mlimani' : 'Goba'
                        } tarehe ${confirmedReservation.date} saa ${confirmedReservation.time}.`
                      : `Hello Kisinia! I submitted table request ${confirmedReservation.id} for ${confirmedReservation.guests} guests at ${
                          confirmedReservation.branchId === 'mlimani' ? 'Mlimani' : 'Goba'
                        } on ${confirmedReservation.date} at ${confirmedReservation.time}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta text-label-lg"
                >
                  {t.locationsPage.confirmViaWhatsapp}
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedReservation(null)}
                  className="px-5 py-2.5 rounded-sm border border-light-outline text-light-on-surface hover:bg-light-surface-container text-label-lg cursor-pointer"
                >
                  {t.locationsPage.submitAnother}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-sm bg-light-error-container text-light-on-error-container text-body-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.branchLabel}
                  </span>
                  <select
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value as BranchId)}
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                  >
                    <option value="mlimani">Kisinia — Mlimani City</option>
                    <option value="goba">Kisinia — Goba Dangote</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.partySizeLabel}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.fullNameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.locationsPage.fullNamePlaceholder}
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.phoneLabel}
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+255 7XX XXX XXX"
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.dateLabel}
                  </span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.timeLabel}
                  </span>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md text-light-on-surface">
                    {t.locationsPage.occasionLabel}
                  </span>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                  >
                    {t.locationsPage.occasions.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md text-light-on-surface">
                  {t.locationsPage.notesLabel}
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.locationsPage.notesPlaceholder}
                  className="rounded-sm border border-light-outline-variant bg-light-background px-3 py-2.5 text-body-md text-light-on-surface"
                />
              </label>

              <button
                type="submit"
                className="w-full sm:w-auto self-start px-7 py-3 rounded-sm bg-light-primary text-light-on-primary hover:bg-terracotta transition-colors font-body text-label-lg cursor-pointer"
              >
                {t.locationsPage.submitReservation}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
