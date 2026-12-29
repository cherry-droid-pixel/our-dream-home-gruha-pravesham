import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, Copy, RotateCcw, Share2 } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { buildShareableUrl } from '../data/defaultInvitation';
import {
  FloralCornerOrnament,
  GaneshaCrest,
  GoldLotusDivider,
  SacredDiyaIcon,
} from './Ornaments';

interface FooterBlessingProps {
  data: InvitationData;
  onReplayOpening: () => void;
  onRingBell: () => void;
}

export const FooterBlessing: React.FC<FooterBlessingProps> = ({
  data,
  onReplayOpening,
  onRingBell,
}) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = buildShareableUrl(data, true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback prompt
      window.prompt('Copy this shareable invitation URL:', shareUrl);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${data.title} – ${data.ceremonyTitle}`,
          text: `You are warmly invited to the ${data.ceremonyTitle} of ${data.familyNames}.`,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled share
      }
    }
    void handleCopy();
  };

  return (
    <footer className="relative overflow-hidden bg-maroon-deep text-ivory">
      {/* Subtle gilded top border */}
      <div className="h-1 w-full bg-gold-gradient" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(134, 43, 61, 0.45) 0%, rgba(51, 8, 18, 0.96) 65%)',
        }}
        aria-hidden="true"
      />

      <FloralCornerOrnament
        className="pointer-events-none absolute left-3 top-5 h-20 w-20 opacity-45 sm:left-6 sm:h-28 sm:w-28"
        color="#E4C676"
      />
      <FloralCornerOrnament
        className="pointer-events-none absolute right-3 top-5 h-20 w-20 rotate-90 opacity-45 sm:right-6 sm:h-28 sm:w-28"
        color="#E4C676"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95 }}
          className="flex flex-col items-center"
        >
          <GaneshaCrest className="h-16 w-14 opacity-95" />
          <div className="mt-2 flex items-center gap-3">
            <SacredDiyaIcon className="h-10 w-10" />
            <span className="font-royal text-[11px] tracking-[0.34em] text-gold-light uppercase">
              Subham Bhavatu
            </span>
            <SacredDiyaIcon className="h-10 w-10" />
          </div>

          <GoldLotusDivider variant="light" className="my-5 h-7 w-64 opacity-85" />

          <h2 className="text-gold-foil-bright font-display text-4xl font-semibold leading-tight sm:text-6xl">
            “{data.finalBlessingTitle}”
          </h2>

          <p className="mt-6 font-script text-4xl text-champagne-light sm:text-5xl">
            With love,
          </p>
          <p className="mt-1 font-royal text-xl tracking-[0.14em] text-gold-shimmer sm:text-2xl">
            {data.familyNames}
          </p>
          <p className="mt-2 font-sans text-xs tracking-[0.22em] text-blush/85 uppercase">
            {data.poojaDisplayDate} &nbsp;·&nbsp; {data.cityLabel}
          </p>

          {/* Shareable Website URL Card */}
          <div className="mt-12 w-full max-w-xl rounded-2xl border border-gold-light/40 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
            <p className="font-royal text-[10px] tracking-[0.28em] text-gold-shimmer uppercase">
              Share This Invitation With Loved Ones
            </p>
            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="flex-1 truncate rounded-xl border border-gold-light/30 bg-maroon-deep/70 px-3.5 py-2.5 text-left font-sans text-xs text-champagne-light/85">
                {shareUrl}
              </div>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="shimmer-sweep inline-flex items-center gap-1.5 rounded-xl border border-gold-shimmer/75 bg-gold-gradient px-4 py-2.5 font-sans text-xs font-semibold text-maroon-deep transition hover:scale-[1.03]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleNativeShare()}
                  aria-label="Share invitation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gold-light/45 bg-white/10 text-gold-shimmer transition hover:bg-white/20"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Utility Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onRingBell}
              className="inline-flex items-center gap-2 rounded-full border border-gold-light/35 bg-white/5 px-4 py-2 font-sans text-xs text-champagne-light/90 transition hover:border-gold-light/70 hover:bg-white/10"
            >
              <Bell className="h-3.5 w-3.5 text-gold-light" />
              Ring Temple Bell
            </button>

            <button
              type="button"
              onClick={onReplayOpening}
              className="inline-flex items-center gap-2 rounded-full border border-gold-light/35 bg-white/5 px-4 py-2 font-sans text-xs text-champagne-light/90 transition hover:border-gold-light/70 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5 text-gold-light" />
              Replay Envelope Opening
            </button>
          </div>

          <p className="mt-10 font-sans text-[11px] tracking-[0.14em] text-champagne-light/50">
            {data.title} · {data.ceremonyTitle} · Crafted with devotion &amp; grace
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
