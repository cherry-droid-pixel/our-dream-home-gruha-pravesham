import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, ImagePlus, X } from 'lucide-react';
import { GalleryItem } from '../types/invitation';
import { GoldLotusDivider } from './Ornaments';

interface GallerySectionProps {
  items: GalleryItem[];
  onOpenCustomizeGallery: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  items,
  onOpenCustomizeGallery,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="paper-texture relative overflow-hidden bg-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center"
        >
          <span className="font-royal text-[11px] tracking-[0.34em] text-gold-antique uppercase">
            A Glimpse Inside
          </span>
          <h2 className="mt-2 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            Our Dream Abode
          </h2>
          <GoldLotusDivider className="mx-auto mt-3 h-7 w-60" />
          <p className="mx-auto mt-3 max-w-xl font-sans text-sm text-ink-muted sm:text-base">
            Spaces crafted with devotion, warm ivory tones, and cherished blessings — tap any photograph to view in full screen.
          </p>
        </motion.div>

        {/* Editorial 2x2 Asymmetric Luxury Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`ornate-card group relative flex flex-col overflow-hidden rounded-2xl bg-ivory-light text-left transition-transform duration-500 hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-gold ${
                idx === 1 || idx === 2 ? 'sm:translate-y-5' : ''
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-champagne">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Soft luxury gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent opacity-65 transition-opacity duration-500 group-hover:opacity-80" />

                {/* Category badge */}
                <span className="absolute left-4 top-4 rounded-full border border-gold-light/65 bg-maroon-deep/70 px-3.5 py-1 font-royal text-[10px] tracking-[0.22em] text-gold-shimmer uppercase backdrop-blur-sm">
                  {item.category}
                </span>

                {/* Expand affordance */}
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold-light/55 bg-maroon-deep/65 text-gold-shimmer opacity-90 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Expand className="h-4 w-4" />
                </span>

                {/* Caption overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-6">
                  <h3 className="font-display text-2xl font-semibold text-ivory-light drop-shadow sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-champagne-light/90 sm:text-sm">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Subtle button allowing the hosts to replace gallery images with their real family photos */}
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={onOpenCustomizeGallery}
            className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-champagne-light/80 px-5 py-2.5 font-sans text-xs font-medium tracking-[0.08em] text-maroon transition hover:border-maroon/50 hover:bg-champagne"
          >
            <ImagePlus className="h-4 w-4 text-gold-antique" />
            Add or Replace With Your Own Family Photos
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-light/50 bg-maroon-deep/80 text-gold-shimmer transition hover:bg-maroon sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev / Next arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/50 bg-maroon-deep/75 text-gold-shimmer transition hover:bg-maroon sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % items.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/50 bg-maroon-deep/75 text-gold-shimmer transition hover:bg-maroon sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-gold-light/55 bg-maroon-deep shadow-2xl"
            >
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[70vh] w-full object-contain bg-black/30"
              />
              <div className="border-t border-gold-light/25 bg-maroon-gradient px-6 py-4 text-center">
                <span className="font-royal text-[10px] tracking-[0.26em] text-gold-light uppercase">
                  {activeItem.category} &nbsp;·&nbsp; {activeIndex + 1} / {items.length}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ivory-light sm:text-3xl">
                  {activeItem.title}
                </h3>
                <p className="mt-1 font-sans text-xs text-champagne-light/85 sm:text-sm">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
