import React, { useState } from 'react';
import { Bell, Check, Pencil, Share2, Volume2, VolumeX } from 'lucide-react';

interface FloatingControlsProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onRingBell: () => void;
  onOpenCustomize: () => void;
  onShare: () => Promise<boolean>;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  isPlaying,
  onToggleMusic,
  onRingBell,
  onOpenCustomize,
  onShare,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShareClick = async () => {
    const ok = await onShare();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-gold-light/65 bg-[#330812]/90 px-2.5 py-2 text-gold-shimmer shadow-[0_14px_38px_rgba(36,6,14,0.48)] backdrop-blur-md sm:bottom-6 sm:right-6"
      role="toolbar"
      aria-label="Invitation controls"
    >
      {/* Prominent Music Mute / Unmute Button */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isPlaying ? 'Mute background music' : 'Play traditional background music'}
        title={isPlaying ? 'Mute Music' : 'Play Music'}
        className="flex h-10 items-center gap-2 rounded-full border border-gold-light/45 bg-white/10 px-3.5 text-xs font-medium tracking-[0.08em] text-ivory-light transition hover:border-gold-shimmer hover:bg-white/15"
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-4 w-4 text-gold-shimmer" />
            <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
              <span className="sound-bar h-full w-[2px] rounded-full bg-gold-shimmer" />
              <span
                className="sound-bar h-full w-[2px] rounded-full bg-gold-shimmer"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="sound-bar h-full w-[2px] rounded-full bg-gold-shimmer"
                style={{ animationDelay: '0.4s' }}
              />
            </span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4 text-champagne-light/75" />
            <span className="hidden font-sans text-[11px] sm:inline">Music</span>
          </>
        )}
      </button>

      {/* Temple Bell Chime */}
      <button
        type="button"
        onClick={onRingBell}
        aria-label="Ring temple bell"
        title="Ring Temple Bell"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-gold-shimmer/90 transition hover:border-gold-light/40 hover:bg-white/10"
      >
        <Bell className="h-4 w-4" />
      </button>

      {/* Edit Event Details */}
      <button
        type="button"
        onClick={onOpenCustomize}
        aria-label="Edit event details"
        title="Edit Event Details"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-gold-shimmer/90 transition hover:border-gold-light/40 hover:bg-white/10"
      >
        <Pencil className="h-4 w-4" />
      </button>

      {/* Share URL */}
      <button
        type="button"
        onClick={() => void handleShareClick()}
        aria-label="Copy shareable invitation link"
        title={copied ? 'Link Copied!' : 'Share Invitation Link'}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-gold-shimmer/90 transition hover:border-gold-light/40 hover:bg-white/10"
      >
        {copied ? <Check className="h-4 w-4 text-gold-shimmer" /> : <Share2 className="h-4 w-4" />}
      </button>
    </div>
  );
};
