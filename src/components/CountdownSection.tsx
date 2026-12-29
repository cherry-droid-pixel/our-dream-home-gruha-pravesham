import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GoldLotusDivider, SacredDiyaIcon } from './Ornaments';

interface CountdownSectionProps {
  targetISO: string;
  poojaDisplayDay: string;
  poojaDisplayDate: string;
  poojaDisplayTime: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isArrived: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const target = new Date(targetISO).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isArrived: false };
  }
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isArrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isArrived: false,
  };
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  targetISO,
  poojaDisplayDay,
  poojaDisplayDate,
  poojaDisplayTime,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetISO));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetISO));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetISO]);

  const cards = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-champagne-light/65 py-20 sm:py-24"
    >
      {/* Subtle temple border accents */}
      <div className="temple-border-y absolute inset-x-0 top-0 opacity-60" />
      <div className="temple-border-y absolute inset-x-0 bottom-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <SacredDiyaIcon className="h-12 w-12" />
          <span className="mt-2 font-royal text-[11px] tracking-[0.34em] text-gold-antique uppercase">
            Counting Every Sacred Moment
          </span>
          <h2 className="mt-2 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            The Auspicious Muhurtham
          </h2>
          <GoldLotusDivider className="mt-3 h-7 w-60" />
          <p className="mt-2 font-sans text-sm text-ink-muted sm:text-base">
            {poojaDisplayDay}, {poojaDisplayDate} &nbsp;·&nbsp;{' '}
            <span className="font-medium text-maroon">{poojaDisplayTime}</span>
          </p>
        </motion.div>

        {timeLeft.isArrived ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-10 max-w-xl rounded-2xl border border-gold/60 bg-maroon-gradient px-8 py-9 text-ivory shadow-luxury"
          >
            <Sparkles className="mx-auto h-7 w-7 text-gold-shimmer" />
            <p className="mt-3 font-display text-3xl font-semibold text-gold-shimmer">
              The Auspicious Hour Has Arrived!
            </p>
            <p className="mt-2 font-sans text-sm text-champagne-light/90">
              We look forward to welcoming you and celebrating this blessed milestone together.
            </p>
          </motion.div>
        ) : (
          <div className="mx-auto mt-11 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {cards.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className="shimmer-sweep relative flex flex-col items-center justify-center rounded-2xl border border-gold/60 bg-gradient-to-b from-ivory-light via-champagne-light to-champagne px-4 py-6 shadow-[0_18px_40px_-20px_rgba(75,16,29,0.28),inset_0_1px_0_rgba(255,255,255,0.85)] sm:py-8"
              >
                {/* Inner engraved gold frame */}
                <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold/30" />
                {/* Tiny decorative top & bottom diamond dots */}
                <span className="absolute -top-1 h-2 w-2 rotate-45 bg-gold" />
                <span className="absolute -bottom-1 h-2 w-2 rotate-45 bg-gold" />

                <div className="relative flex h-14 items-center justify-center overflow-hidden sm:h-16">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={item.value}
                      initial={{ y: -16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 16, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="text-gold-foil font-display text-5xl font-bold tabular-nums leading-none sm:text-6xl"
                      style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
                    >
                      {String(item.value).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="mt-3 font-royal text-[11px] font-medium tracking-[0.26em] text-maroon uppercase">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
