import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, UtensilsCrossed } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { FloralCornerOrnament, GaneshaCrest, GoldLotusDivider } from './Ornaments';

interface EventDetailsSectionProps {
  data: InvitationData;
}

export const EventDetailsSection: React.FC<EventDetailsSectionProps> = ({ data }) => {
  return (
    <section
      id="invitation"
      className="paper-texture relative overflow-hidden bg-ivory py-24 sm:py-32"
    >
      {/* Ambient blush & gold radial aura */}
      <div
        className="pointer-events-none absolute -left-28 top-16 h-80 w-80 rounded-full bg-blush/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-16 h-80 w-80 rounded-full bg-gold-light/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Heartfelt Invitation Message Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-royal text-[11px] tracking-[0.34em] text-gold-antique uppercase">
            A Heartfelt Invitation
          </span>
          <h2 className="mt-2 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            Stepping Into Our Forever Sanctuary
          </h2>
          <GoldLotusDivider className="mx-auto my-5 h-7 w-64" />
          <p className="font-display text-xl italic leading-relaxed text-ink sm:text-2xl sm:leading-[1.65]">
            “{data.invitationMessage}”
          </p>
        </motion.div>

        {/* Royal Arch Invitation Card (Elevated Luxury Homage to the Family's Uploaded Card) */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-3xl"
        >
          {/* Decorative outer ivory mat with blush corners */}
          <div className="ornate-card relative rounded-[28px] bg-gradient-to-b from-ivory-light to-champagne-light p-4 sm:p-7 md:p-9">
            <FloralCornerOrnament className="pointer-events-none absolute left-2 top-2 h-20 w-20 opacity-85 sm:h-28 sm:w-28" />
            <FloralCornerOrnament className="pointer-events-none absolute right-2 top-2 h-20 w-20 rotate-90 opacity-85 sm:h-28 sm:w-28" />
            <FloralCornerOrnament className="pointer-events-none absolute bottom-2 left-2 h-20 w-20 -rotate-90 opacity-85 sm:h-28 sm:w-28" />
            <FloralCornerOrnament className="pointer-events-none absolute bottom-2 right-2 h-20 w-20 rotate-180 opacity-85 sm:h-28 sm:w-28" />

            {/* Deep Maroon Palace Arch Inner Folio */}
            <div className="arch-top relative mx-auto overflow-hidden border-2 border-gold-light/70 bg-maroon-gradient px-6 pb-12 pt-14 text-center text-ivory shadow-[0_24px_55px_-20px_rgba(45,8,16,0.55)] sm:px-12 sm:pb-16 sm:pt-18">
              {/* Inner delicate hairline arch */}
              <div className="arch-top pointer-events-none absolute inset-3 border border-gold-light/35" />

              {/* Subtle golden sheen across top arch */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-40"
                style={{
                  background:
                    'radial-gradient(circle at 50% 10%, rgba(233, 207, 139, 0.38) 0%, transparent 70%)',
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <GaneshaCrest className="h-16 w-14 sm:h-20 sm:w-16" />

                <p className="mt-4 font-royal text-[11px] tracking-[0.34em] text-gold-shimmer uppercase">
                  {data.ceremonyTitle} Ceremony
                </p>

                <h3 className="text-gold-foil-bright mt-2 font-display text-4xl font-semibold sm:text-5xl">
                  {data.title}
                </h3>

                <span className="mt-6 font-sans text-[11px] tracking-[0.28em] text-blush uppercase">
                  {data.invitedByLabel}
                </span>

                <p className="mt-2 font-royal text-lg font-medium tracking-[0.1em] text-ivory-light sm:text-2xl">
                  {data.familyNames}
                </p>

                <GoldLotusDivider variant="light" className="my-6 h-6 w-52 opacity-85" />

                <p className="mx-auto max-w-xl font-display text-lg leading-relaxed text-champagne-light/95 sm:text-xl">
                  {data.familyNote}
                </p>

                {/* Two-column Auspicious Timings mirroring the uploaded card */}
                <div className="mt-10 grid w-full grid-cols-1 gap-6 border-y border-gold-light/35 py-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-gold-light/30">
                  {/* Pooja Timings */}
                  <div className="flex flex-col items-center px-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/55 bg-white/5 text-gold-shimmer">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <span className="mt-3 font-royal text-xs tracking-[0.26em] text-gold-shimmer uppercase">
                      Pooja Timings
                    </span>
                    <span className="mt-2 font-sans text-xs tracking-[0.2em] text-blush uppercase">
                      {data.poojaDisplayDay}
                    </span>
                    <span className="mt-1 font-display text-2xl font-semibold text-ivory-light sm:text-3xl">
                      {data.poojaDisplayDate}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-sm text-champagne-light/90">
                      <Clock className="h-3.5 w-3.5 text-gold-light" />
                      {data.poojaDisplayTime}
                    </span>
                  </div>

                  {/* Lunch Timings */}
                  <div className="flex flex-col items-center px-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/55 bg-white/5 text-gold-shimmer">
                      <UtensilsCrossed className="h-4 w-4" />
                    </div>
                    <span className="mt-3 font-royal text-xs tracking-[0.26em] text-gold-shimmer uppercase">
                      Lunch Timings
                    </span>
                    <span className="mt-2 font-sans text-xs tracking-[0.2em] text-blush uppercase">
                      {data.lunchDisplayDay}
                    </span>
                    <span className="mt-1 font-display text-2xl font-semibold text-ivory-light sm:text-3xl">
                      {data.lunchDisplayDate}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-sm text-champagne-light/90">
                      <Clock className="h-3.5 w-3.5 text-gold-light" />
                      {data.lunchDisplayTime}
                    </span>
                  </div>
                </div>

                {/* Venue Address inside the card */}
                <div className="mt-8 flex flex-col items-center">
                  <div className="inline-flex items-center gap-2 font-royal text-xs tracking-[0.26em] text-gold-shimmer uppercase">
                    <MapPin className="h-4 w-4" />
                    Venue Address
                  </div>
                  <p className="mt-2 font-display text-xl font-medium text-ivory-light sm:text-2xl">
                    {data.venueAddressLine1}
                  </p>
                  <p className="font-sans text-sm text-champagne-light/85">
                    {data.venueAddressLine2}
                  </p>
                </div>

                {/* Graceful Calligraphic Sign-off */}
                <p className="mt-8 font-script text-4xl text-gold-shimmer sm:text-5xl">
                  Don’t Miss It!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
