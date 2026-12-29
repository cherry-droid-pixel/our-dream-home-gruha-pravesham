import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, ImagePlus, RotateCcw, X } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { buildShareableUrl } from '../data/defaultInvitation';

interface CustomizeDrawerProps {
  isOpen: boolean;
  initialTab?: 'details' | 'venue' | 'gallery';
  data: InvitationData;
  onChange: (next: InvitationData) => void;
  onReset: () => void;
  onClose: () => void;
}

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  isOpen,
  initialTab = 'details',
  data,
  onChange,
  onReset,
  onClose,
}) => {
  const [tab, setTab] = useState<'details' | 'venue' | 'gallery'>(initialTab);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (isOpen) setTab(initialTab);
  }, [isOpen, initialTab]);

  const updateField = <K extends keyof InvitationData>(key: K, value: InvitationData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handlePhotoUpload = (index: number, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const nextGallery = [...data.gallery];
      nextGallery[index] = {
        ...nextGallery[index],
        src: reader.result,
      };
      onChange({ ...data, gallery: nextGallery });
    };
    reader.readAsDataURL(file);
  };

  const handleCopyShareLink = async () => {
    const url = buildShareableUrl(data, true);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt('Copy your customized shareable invitation URL:', url);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-maroon-deep/55 backdrop-blur-sm"
          />

          {/* Slide-over Editor Panel */}
          <motion.aside
            key="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-gold/55 bg-ivory text-ink shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold/30 bg-maroon-gradient px-6 py-4 text-ivory">
              <div>
                <span className="font-royal text-[10px] tracking-[0.26em] text-gold-shimmer uppercase">
                  Personalize Invitation
                </span>
                <h2 className="font-display text-2xl font-semibold text-ivory-light">
                  Edit Event Details
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-light/40 text-gold-shimmer transition hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 border-b border-gold/25 bg-champagne-light/80 p-1.5 text-center">
              {(
                [
                  { id: 'details', label: 'Details' },
                  { id: 'venue', label: 'Timings & Map' },
                  { id: 'gallery', label: 'Photos' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-lg py-2 font-royal text-[11px] font-medium tracking-[0.14em] uppercase transition ${
                    tab === item.id
                      ? 'bg-maroon text-gold-shimmer shadow-sm'
                      : 'text-ink-muted hover:text-maroon'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {tab === 'details' && (
                <>
                  <Field
                    label="Main Title"
                    value={data.title}
                    onChange={(v) => updateField('title', v)}
                  />
                  <Field
                    label="Ceremony Subtitle"
                    value={data.ceremonyTitle}
                    onChange={(v) => updateField('ceremonyTitle', v)}
                  />
                  <Field
                    label="Poetic Tagline"
                    value={data.subtitle}
                    onChange={(v) => updateField('subtitle', v)}
                  />
                  <Field
                    label="Family / Host Names"
                    value={data.familyNames}
                    onChange={(v) => updateField('familyNames', v)}
                  />
                  <Field
                    label="Opening Blessing"
                    value={data.openingBlessing}
                    onChange={(v) => updateField('openingBlessing', v)}
                  />
                  <TextAreaField
                    label="Invitation Message"
                    value={data.invitationMessage}
                    onChange={(v) => updateField('invitationMessage', v)}
                  />
                  <TextAreaField
                    label="Card Family Note"
                    value={data.familyNote}
                    onChange={(v) => updateField('familyNote', v)}
                  />
                </>
              )}

              {tab === 'venue' && (
                <>
                  <div className="rounded-xl border border-gold/35 bg-champagne-light/60 p-3.5 text-xs text-ink-muted">
                    Updates the live countdown timer, ceremony card, embedded Google Map, and scannable QR code immediately.
                  </div>
                  <Field
                    label="Countdown Target (ISO Date-Time)"
                    value={data.poojaDateISO}
                    placeholder="2027-01-02T02:48:00+05:30"
                    onChange={(v) => updateField('poojaDateISO', v)}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Pooja Day"
                      value={data.poojaDisplayDay}
                      onChange={(v) => updateField('poojaDisplayDay', v)}
                    />
                    <Field
                      label="Pooja Time"
                      value={data.poojaDisplayTime}
                      onChange={(v) => updateField('poojaDisplayTime', v)}
                    />
                  </div>
                  <Field
                    label="Pooja Date Display"
                    value={data.poojaDisplayDate}
                    onChange={(v) => updateField('poojaDisplayDate', v)}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Lunch Day"
                      value={data.lunchDisplayDay}
                      onChange={(v) => updateField('lunchDisplayDay', v)}
                    />
                    <Field
                      label="Lunch Time"
                      value={data.lunchDisplayTime}
                      onChange={(v) => updateField('lunchDisplayTime', v)}
                    />
                  </div>
                  <Field
                    label="Lunch Date Display"
                    value={data.lunchDisplayDate}
                    onChange={(v) => updateField('lunchDisplayDate', v)}
                  />
                  <Field
                    label="Venue Address Line 1"
                    value={data.venueAddressLine1}
                    onChange={(v) => updateField('venueAddressLine1', v)}
                  />
                  <Field
                    label="Venue Address Line 2"
                    value={data.venueAddressLine2}
                    onChange={(v) => updateField('venueAddressLine2', v)}
                  />
                  <Field
                    label="Google Maps Search / Pin URL"
                    value={data.googleMapsUrl}
                    onChange={(v) => updateField('googleMapsUrl', v)}
                  />
                  <Field
                    label="Map Embed Query"
                    value={data.googleMapsEmbedQuery}
                    onChange={(v) => updateField('googleMapsEmbedQuery', v)}
                  />
                </>
              )}

              {tab === 'gallery' && (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Upload your real house &amp; family photographs to preview them instantly on this device. (Text edits are included in the shareable URL.)
                  </p>
                  {data.gallery.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-xl border border-gold/35 bg-ivory-light p-3"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-16 w-20 shrink-0 rounded-lg object-cover border border-gold/30"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-lg font-semibold text-maroon">
                          {item.title}
                        </p>
                        <span className="font-sans text-[11px] text-ink-muted">
                          {item.category}
                        </span>
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gold/55 bg-champagne-light px-3 py-2 text-[11px] font-medium text-maroon transition hover:bg-champagne">
                        <ImagePlus className="h-3.5 w-3.5" />
                        Replace
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handlePhotoUpload(idx, e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex items-center justify-between gap-3 border-t border-gold/30 bg-champagne-light/85 px-6 py-4">
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon/25 px-3.5 py-2 text-xs font-medium text-maroon transition hover:bg-maroon/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>

              <button
                type="button"
                onClick={() => void handleCopyShareLink()}
                className="shimmer-sweep inline-flex items-center gap-2 rounded-full border border-gold-shimmer/70 bg-gold-gradient px-5 py-2.5 font-royal text-[11px] font-semibold tracking-[0.16em] text-maroon-deep uppercase shadow-gold"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'URL Copied!' : 'Copy Shareable URL'}
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

const Field: React.FC<{
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}> = ({ label, value, placeholder, onChange }) => (
  <div>
    <label className="block font-royal text-[10px] font-semibold tracking-[0.18em] text-maroon uppercase">
      {label}
    </label>
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1.5 w-full rounded-xl border border-gold/40 bg-ivory-light px-3.5 py-2.5 font-sans text-sm text-ink transition focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/25"
    />
  </div>
);

const TextAreaField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
}> = ({ label, value, onChange }) => (
  <div>
    <label className="block font-royal text-[10px] font-semibold tracking-[0.18em] text-maroon uppercase">
      {label}
    </label>
    <textarea
      rows={3}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1.5 w-full resize-none rounded-xl border border-gold/40 bg-ivory-light px-3.5 py-2.5 font-sans text-sm text-ink transition focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/25"
    />
  </div>
);
