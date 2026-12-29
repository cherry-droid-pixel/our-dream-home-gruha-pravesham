import React from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { GoldLotusDivider } from './Ornaments';

interface LocationSectionProps {
  data: InvitationData;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ data }) => {
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    data.googleMapsEmbedQuery || `${data.venueAddressLine1}, ${data.venueAddressLine2}`
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-champagne-light/85 to-champagne/70 py-24 sm:py-32"
    >
      <div className="temple-border-y absolute inset-x-0 top-0 opacity-60" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
          className="text-center"
        >
          <span className="font-royal text-[11px] tracking-[0.34em] text-gold-antique uppercase">
            Find Your Way
          </span>
          <h2 className="mt-2 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            Venue &amp; Directions
          </h2>
          <GoldLotusDivider className="mx-auto mt-3 h-7 w-60" />
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Google Maps Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="ornate-card relative overflow-hidden rounded-3xl bg-ivory-light p-3 sm:p-4 lg:col-span-7"
          >
            <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-gold/35 bg-ivory-light sm:h-[420px]">
              <iframe
                title="Gruha Pravesham Venue Map"
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 bg-ivory-light"
              />

              {/* Animated Floating Location Pin Badge */}
              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-gold/60 bg-ivory-light/95 px-4 py-2 shadow-card backdrop-blur-sm">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-maroon/60 opacity-75" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-maroon" />
                </span>
                <span className="font-royal text-[10px] font-semibold tracking-[0.2em] text-maroon uppercase">
                  {data.cityLabel}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Address + Directions + Live Scannable QR Code */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="ornate-card flex flex-col justify-between rounded-3xl bg-maroon-gradient p-7 text-center text-ivory sm:p-9 lg:col-span-5"
          >
            <div className="flex flex-col items-center">
              {/* Animated Pin Icon */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-light/70 bg-white/10 text-gold-shimmer shadow-[0_0_24px_rgba(233,207,139,0.28)]"
              >
                <MapPin className="h-6 w-6" />
              </motion.div>

              <span className="mt-4 font-royal text-[11px] tracking-[0.28em] text-gold-light uppercase">
                {data.venueName}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-ivory-light sm:text-3xl">
                {data.venueAddressLine1}
              </h3>
              <p className="mt-1 font-sans text-sm text-champagne-light/85">
                {data.venueAddressLine2}
              </p>

              {/* Luxury Scannable QR Code Card */}
              <div className="mt-7 flex flex-col items-center rounded-2xl border border-gold-light/60 bg-ivory-light p-4 shadow-[0_14px_34px_rgba(0,0,0,0.3)]">
                <QRCodeSVG
                  value={data.googleMapsUrl}
                  size={140}
                  bgColor="#FDFBF6"
                  fgColor="#4B101D"
                  level="M"
                  includeMargin={false}
                />
                <span className="mt-2.5 font-royal text-[10px] font-semibold tracking-[0.24em] text-maroon uppercase">
                  Scan for Directions
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={data.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer-sweep inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold-shimmer/80 bg-gold-gradient px-6 py-3.5 font-royal text-xs font-semibold tracking-[0.2em] text-maroon-deep uppercase shadow-gold transition hover:scale-[1.02]"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <p className="font-sans text-[11px] text-champagne-light/70">
                Opens directly in Google Maps for turn-by-turn navigation
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
