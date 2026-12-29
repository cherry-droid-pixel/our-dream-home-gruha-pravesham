import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Flame, Flower2, Home, UtensilsCrossed } from 'lucide-react';
import { TimelineEvent } from '../types/invitation';
import { GoldLotusDivider } from './Ornaments';

interface TimelineSectionProps {
  events: TimelineEvent[];
}

const iconMap = {
  lotus: Flower2,
  home: Home,
  lamp: Flame,
  utensils: UtensilsCrossed,
};

export const TimelineSection: React.FC<TimelineSectionProps> = ({ events }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-champagne-light/70 to-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
          className="text-center"
        >
          <span className="font-royal text-[11px] tracking-[0.34em] text-gold-antique uppercase">
            Order of Ceremonies
          </span>
          <h2 className="mt-2 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            Sacred Timeline
          </h2>
          <GoldLotusDivider className="mx-auto mt-3 h-7 w-60" />
          <p className="mx-auto mt-3 max-w-xl font-sans text-sm text-ink-muted sm:text-base">
            Every ritual crafted with devotion, warmth, and timeless South Indian tradition.
          </p>
        </motion.div>

        {/* Vertical Animated Golden Thread Timeline */}
        <div ref={sectionRef} className="relative mt-16">
          {/* Static subtle guide line */}
          <div
            className="absolute bottom-4 left-7 top-4 w-[2px] bg-gold/20 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {/* Animated scroll-drawn metallic gold line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-7 top-4 w-[2px] bg-gradient-to-b from-gold-antique via-gold-light to-maroon md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {events.map((event, idx) => {
              const Icon = iconMap[event.icon] ?? Flower2;
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={event.id}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Animated Lotus / Diya Marker Node */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="absolute left-7 top-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-gold-light bg-maroon-gradient text-gold-shimmer shadow-[0_0_0_6px_rgba(250,246,238,0.95),0_10px_24px_rgba(75,16,29,0.28)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>

                  {/* Card Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-16 md:ml-0 md:w-[calc(50%-42px)] ${
                      isLeft ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <div className="ornate-card shimmer-sweep group rounded-2xl bg-ivory-light/95 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                      <span className="inline-block rounded-full border border-gold/40 bg-champagne-light px-3.5 py-1 font-royal text-[10px] font-medium tracking-[0.22em] text-gold-antique uppercase">
                        {event.dayDate} · {event.time}
                      </span>

                      <p className="mt-3 font-script text-2xl text-maroon-light">
                        {event.sanskritLabel}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-maroon sm:text-3xl">
                        {event.title}
                      </h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                        {event.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Spacer for alternating desktop layout */}
                  <div className="hidden md:block md:w-[calc(50%-42px)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
