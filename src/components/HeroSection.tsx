import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarDays, ChevronDown, MapPin } from 'lucide-react';
import { GaneshaCrest, GoldLotusDivider, ToranGarlandStrip } from './Ornaments';

interface HeroSectionProps {
  title: string;
  ceremonyTitle: string;
  subtitle: string;
  familyNames: string;
  poojaDisplayDate: string;
  cityLabel: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  ceremonyTitle,
  subtitle,
  familyNames,
  poojaDisplayDate,
  cityLabel,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, 48]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-maroon-deep"
    >
      {/* Parallax Traditional Indian Entrance Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src="./images/hero-entrance.jpg"
          alt="Traditional Indian home entrance decorated with mango leaves, marigold garlands, brass diyas and floral rangoli"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        {/* Layered luxury warm maroon + gold dusk vignette for crisp serif legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(44, 10, 18, 0.72) 0%, rgba(44, 12, 18, 0.42) 38%, rgba(46, 11, 19, 0.62) 72%, rgba(43, 8, 16, 0.92) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(233, 207, 139, 0.14) 0%, transparent 60%)',
          }}
        />
      </motion.div>

      {/* Delicate Top Mango-Leaf & Marigold Toran */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 opacity-85">
        <ToranGarlandStrip className="h-10 w-full sm:h-12 md:h-14" />
      </div>

      {/* Main Centerpiece Typography */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 pb-20 pt-24 text-center sm:px-8"
      >
        {/* Sacred Ganesha Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <GaneshaCrest className="h-14 w-12 drop-shadow-[0_4px_18px_rgba(233,207,139,0.45)] sm:h-16 sm:w-14" />
          <span className="mt-2 font-royal text-[11px] font-medium tracking-[0.38em] text-gold-shimmer uppercase sm:text-xs">
            {ceremonyTitle}
          </span>
        </motion.div>

        <GoldLotusDivider variant="light" className="my-4 h-7 w-56 opacity-90 sm:w-72" />

        {/* Grand Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-gold-foil-bright font-display text-5xl font-semibold leading-[1.06] tracking-[0.02em] drop-shadow-[0_6px_28px_rgba(0,0,0,0.5)] sm:text-7xl md:text-8xl"
        >
          {title}
        </motion.h1>

        {/* Poetic Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl font-display text-xl italic tracking-[0.03em] text-champagne-light/95 sm:text-2xl md:text-[28px]"
        >
          {subtitle}
        </motion.p>

        {/* Hosts Family Names */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center"
        >
          <span className="font-sans text-[11px] tracking-[0.3em] text-gold-light/85 uppercase">
            Warmly Invited By
          </span>
          <p className="mt-2 font-royal text-lg font-medium tracking-[0.14em] text-ivory-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-2xl">
            {familyNames}
          </p>
        </motion.div>

        {/* Date & City Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.58 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 rounded-full border border-gold-light/40 bg-maroon-deep/55 px-5 py-2.5 text-champagne-light shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-md sm:gap-5 sm:px-7"
        >
          <span className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.08em] sm:text-sm">
            <CalendarDays className="h-4 w-4 text-gold-light" />
            {poojaDisplayDate}
          </span>
          <span className="hidden h-4 w-px bg-gold-light/40 sm:inline-block" />
          <span className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.08em] sm:text-sm">
            <MapPin className="h-4 w-4 text-gold-light" />
            {cityLabel}
          </span>
        </motion.div>

        {/* Quick Anchor Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#invitation"
            className="shimmer-sweep rounded-full border border-gold-shimmer/75 bg-gold-gradient px-6 py-3 font-royal text-[11px] font-semibold tracking-[0.2em] text-maroon-deep uppercase shadow-gold transition hover:scale-[1.03]"
          >
            View Invitation
          </a>
          <a
            href="#location"
            className="rounded-full border border-gold-light/50 bg-maroon-deep/40 px-6 py-3 font-royal text-[11px] font-medium tracking-[0.2em] text-champagne-light uppercase backdrop-blur-sm transition hover:border-gold-shimmer hover:bg-maroon/65"
          >
            Venue &amp; Directions
          </a>
        </motion.div>
      </motion.div>

      {/* Elegant Animated Scroll Indicator */}
      <motion.a
        href="#invitation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 1 }}
        aria-label="Scroll to invitation message"
        className="absolute bottom-14 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-gold-shimmer/90 transition hover:text-gold-shimmer sm:bottom-16"
      >
        <span className="font-royal text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-9 w-5 flex-col items-center justify-center rounded-full border border-gold-light/55"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.div>
      </motion.a>

      {/* Seamless scalloped cream wave transition into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 sm:h-14">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0,44 C260,86 480,10 720,42 C960,74 1180,10 1440,46 L1440,80 L0,80 Z"
            fill="#FAF6EE"
          />
        </svg>
      </div>
    </section>
  );
};
