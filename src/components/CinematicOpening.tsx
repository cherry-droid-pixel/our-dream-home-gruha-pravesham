import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { FloralCornerOrnament, GaneshaCrest, GoldLotusDivider } from './Ornaments';
import { FloatingPetals } from './FloatingPetals';

interface CinematicOpeningProps {
  openingBlessing: string;
  title: string;
  ceremonyTitle: string;
  familyNames: string;
  poojaDisplayDate: string;
  onEnter: (withMusic: boolean) => void;
}

export const CinematicOpening: React.FC<CinematicOpeningProps> = ({
  openingBlessing,
  title,
  ceremonyTitle,
  familyNames,
  poojaDisplayDate,
  onEnter,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'done'>('sealed');

  useEffect(() => {
    if (stage !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [stage]);

  const handleOpen = (withMusic: boolean) => {
    if (stage !== 'sealed') return;
    setStage('opening');
    // Trigger parent callback immediately on user click so Web Audio unlocks cleanly
    onEnter(withMusic);
    window.setTimeout(() => {
      setStage('done');
    }, 1750);
  };

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="cinematic-opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-maroon-deep"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(126, 36, 54, 0.92) 0%, rgba(75, 16, 29, 0.98) 52%, rgba(42, 7, 15, 1) 100%)',
          }}
        >
          {/* Floating golden particles & petals */}
          <FloatingPetals variant="gold-dust" density="medium" className="absolute inset-0 z-0" />
          <FloatingPetals variant="petals" density="light" className="absolute inset-0 z-0" />

          {/* Subtle royal mandala aura behind the envelope */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute z-0 h-[560px] w-[560px] rounded-full border border-gold-light/10 md:h-[760px] md:w-[760px]"
            style={{
              background:
                'radial-gradient(circle, rgba(217,186,109,0.14) 0%, rgba(217,186,109,0.03) 48%, transparent 70%)',
            }}
          />

          {/* Outer gilded frame corners */}
          <FloralCornerOrnament
            className="pointer-events-none absolute left-3 top-3 h-20 w-20 opacity-60 sm:left-6 sm:top-6 sm:h-28 sm:w-28"
            color="#E4C676"
          />
          <FloralCornerOrnament
            className="pointer-events-none absolute right-3 top-3 h-20 w-20 rotate-90 opacity-60 sm:right-6 sm:top-6 sm:h-28 sm:w-28"
            color="#E4C676"
          />
          <FloralCornerOrnament
            className="pointer-events-none absolute bottom-3 left-3 h-20 w-20 -rotate-90 opacity-60 sm:bottom-6 sm:left-6 sm:h-28 sm:w-28"
            color="#E4C676"
          />
          <FloralCornerOrnament
            className="pointer-events-none absolute bottom-3 right-3 h-20 w-20 rotate-180 opacity-60 sm:bottom-6 sm:right-6 sm:h-28 sm:w-28"
            color="#E4C676"
          />

          {/* Content Container */}
          <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-5 text-center">
            {/* Opening Blessing Header */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-col items-center"
            >
              <span className="font-royal text-[11px] tracking-[0.34em] text-gold-light/85 uppercase sm:text-xs">
                ॥ శ్రీ గణేశాయ నమః ॥
              </span>
              <p className="mt-2 font-script text-3xl text-gold-shimmer sm:text-4xl">
                {openingBlessing}
              </p>
              <GoldLotusDivider variant="light" className="mt-2 h-6 w-48 opacity-80" />
            </motion.div>

            {/* Animated Luxury Envelope / Card */}
            <div className="relative w-full max-w-[380px] sm:max-w-[430px]" style={{ perspective: '1200px' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{
                  opacity: 1,
                  scale: stage === 'opening' ? 1.04 : 1,
                  y: stage === 'opening' ? 18 : 0,
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[265px] w-full rounded-xl shadow-[0_32px_80px_-12px_rgba(0,0,0,0.65)] sm:h-[295px]"
              >
                {/* Envelope Back Lining (Ivory + Gold shimmer) */}
                <div className="absolute inset-0 rounded-xl border border-gold-light/55 bg-gradient-to-b from-[#3A0C16] to-[#26050D]" />

                {/* Inner Invitation Card rising out */}
                <motion.div
                  animate={
                    stage === 'opening'
                      ? { y: -118, scale: 1.04, opacity: 1 }
                      : { y: 8, scale: 0.94, opacity: 0.98 }
                  }
                  transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="paper-texture absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center rounded-lg border border-gold/70 bg-gradient-to-b from-ivory-light via-ivory to-champagne px-5 py-4 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)]"
                >
                  <div className="pointer-events-none absolute inset-1.5 rounded border border-gold/35" />
                  <GaneshaCrest className="h-12 w-10 sm:h-14 sm:w-12" />
                  <span className="mt-1 font-royal text-[10px] tracking-[0.3em] text-gold-antique uppercase">
                    {ceremonyTitle}
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-maroon sm:text-4xl">
                    {title}
                  </h2>
                  <p className="mt-1.5 font-display text-sm italic text-ink-muted sm:text-base">
                    {familyNames}
                  </p>
                  <span className="mt-2 rounded-full border border-gold/40 bg-champagne-light px-3 py-0.5 font-royal text-[9px] tracking-[0.2em] text-maroon uppercase">
                    {poojaDisplayDate}
                  </span>
                </motion.div>

                {/* Envelope Front Side Pockets */}
                <div
                  className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-xl"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 400 280" preserveAspectRatio="none" className="h-full w-full">
                    <defs>
                      <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6D1D2E" />
                        <stop offset="100%" stopColor="#4A0F1D" />
                      </linearGradient>
                      <linearGradient id="envBottom" x1="0.5" y1="0" x2="0.5" y2="1">
                        <stop offset="0%" stopColor="#5D1626" />
                        <stop offset="100%" stopColor="#3B0B16" />
                      </linearGradient>
                    </defs>
                    {/* Left & right flaps */}
                    <polygon points="0,0 200,155 0,280" fill="url(#envLeft)" stroke="#C9A44F" strokeOpacity="0.35" strokeWidth="1" />
                    <polygon points="400,0 200,155 400,280" fill="url(#envLeft)" stroke="#C9A44F" strokeOpacity="0.35" strokeWidth="1" />
                    {/* Bottom pocket */}
                    <polygon points="0,280 200,136 400,280" fill="url(#envBottom)" stroke="#D9BA6D" strokeOpacity="0.55" strokeWidth="1.2" />
                  </svg>
                </div>

                {/* Envelope Top Flap (lifts open in 3D) */}
                <motion.div
                  animate={stage === 'opening' ? { rotateX: 175 } : { rotateX: 0 }}
                  transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[155px] sm:h-[172px]"
                >
                  <svg viewBox="0 0 400 170" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]">
                    <defs>
                      <linearGradient id="flapGrad" x1="0.5" y1="0" x2="0.5" y2="1">
                        <stop offset="0%" stopColor="#7A2235" />
                        <stop offset="65%" stopColor="#591525" />
                        <stop offset="100%" stopColor="#430D19" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,10 Q0,0 10,0 L390,0 Q400,0 400,10 L208,162 Q200,168 192,162 Z"
                      fill="url(#flapGrad)"
                      stroke="#E4C676"
                      strokeOpacity="0.72"
                      strokeWidth="1.5"
                    />
                  </svg>
                </motion.div>

                {/* Embossed Gold Wax Seal Button — dead-centered on flap apex */}
                <div className="absolute left-1/2 top-[148px] z-30 -translate-x-1/2 -translate-y-1/2 sm:top-[164px]">
                  <motion.button
                    type="button"
                    onClick={() => handleOpen(true)}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.96 }}
                    animate={
                      stage === 'opening'
                        ? { scale: 0, opacity: 0, y: -32 }
                        : { scale: 1, opacity: 1, y: 0 }
                    }
                    transition={{ duration: 0.45 }}
                    aria-label="Open Housewarming Invitation with Music"
                    className="shimmer-sweep group relative flex h-[78px] w-[78px] cursor-pointer flex-col items-center justify-center rounded-full border-2 border-gold-shimmer/90 shadow-[0_10px_30px_rgba(0,0,0,0.55),0_0_24px_rgba(233,207,139,0.45)] sm:h-[86px] sm:w-[86px]"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #F6E4AE 0%, #CFA64A 38%, #9A7121 78%, #6D4E13 100%)',
                    }}
                  >
                    <span className="absolute inset-1 rounded-full border border-maroon/30" />
                    <GaneshaCrest
                      className="h-11 w-9 drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)] sm:h-12 sm:w-10"
                      strokeColor="#3D0B16"
                    />
                  </motion.button>
                  <span
                    className={`pointer-events-none absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap text-center font-royal text-[10px] tracking-[0.26em] text-gold-shimmer uppercase transition-opacity duration-300 ${
                      stage === 'opening' ? 'opacity-0' : 'opacity-95'
                    }`}
                  >
                    Tap Seal to Open
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-12 flex flex-col items-center gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={() => handleOpen(true)}
                className="shimmer-sweep inline-flex items-center gap-2.5 rounded-full border border-gold-shimmer/80 bg-gold-gradient px-7 py-3.5 font-royal text-xs font-semibold tracking-[0.2em] text-maroon-deep uppercase shadow-gold transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Volume2 className="h-4 w-4" />
                Open Invitation
                <Sparkles className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-gold-light/35 bg-white/5 px-5 py-3 font-sans text-xs tracking-[0.14em] text-champagne/85 backdrop-blur-sm transition hover:border-gold-light/65 hover:bg-white/10"
              >
                <VolumeX className="h-3.5 w-3.5" />
                Enter Silently
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: stage === 'opening' ? 0 : 0.72 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-4 font-sans text-[11px] tracking-[0.12em] text-gold-light/70"
            >
              Includes gentle temple bell &amp; traditional Indian instrumental music
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
