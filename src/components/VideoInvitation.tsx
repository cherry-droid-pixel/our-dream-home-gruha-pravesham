import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Flame,
  Flower2,
  Home,
  Loader2,
  MapPin,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Share2,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { indianAudio } from '../utils/audioEngine';
import {
  SCENE_STARTS,
  TOTAL_VIDEO_SECONDS,
  exportInvitationVideo,
} from '../utils/videoExporter';
import {
  FloralCornerOrnament,
  GaneshaCrest,
  GoldLotusDivider,
  SacredDiyaIcon,
} from './Ornaments';
import { FloatingPetals } from './FloatingPetals';

interface VideoInvitationProps {
  data: InvitationData;
  onOpenCustomize: () => void;
  onShare: () => Promise<boolean>;
}

const SCENE_LABELS = [
  'Blessing',
  'Our Home',
  'Invitation',
  'Timings',
  'Timeline',
  'Venue',
  'Wishes',
];

const timelineIcons = {
  lotus: Flower2,
  home: Home,
  lamp: Flame,
  utensils: UtensilsCrossed,
};

function formatTime(sec: number): string {
  const s = Math.max(0, Math.min(TOTAL_VIDEO_SECONDS, Math.floor(sec)));
  return `00:${String(s).padStart(2, '0')}`;
}

function getSceneIndex(time: number): number {
  for (let i = SCENE_STARTS.length - 1; i >= 0; i -= 1) {
    if (time >= SCENE_STARTS[i]) return i;
  }
  return 0;
}

export const VideoInvitation: React.FC<VideoInvitationProps> = ({
  data,
  onOpenCustomize,
  onShare,
}) => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportNotice, setExportNotice] = useState('');

  const lastBellSceneRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);

  const activeScene = useMemo(() => getSceneIndex(currentTime), [currentTime]);

  // Smooth playback clock using requestAnimationFrame
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      return;
    }

    lastFrameRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_VIDEO_SECONDS) {
          setIsPlaying(false);
          setIsEnded(true);
          return TOTAL_VIDEO_SECONDS;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  // Subtle temple bell chimes on key scene transitions
  useEffect(() => {
    if (!hasStarted || !isPlaying || isMuted) return;
    if (
      (activeScene === 0 || activeScene === 2 || activeScene === 6) &&
      lastBellSceneRef.current !== activeScene
    ) {
      lastBellSceneRef.current = activeScene;
      indianAudio.playTempleBell(activeScene === 2 ? 0.14 : 0.22);
    }
  }, [activeScene, hasStarted, isPlaying, isMuted]);

  const handleStart = (withAudio: boolean) => {
    setHasStarted(true);
    setIsEnded(false);
    setCurrentTime(0);
    lastBellSceneRef.current = 0;
    setIsMuted(!withAudio);
    if (withAudio) {
      indianAudio.playTempleBell(0.24);
      indianAudio.startAmbient();
    } else {
      indianAudio.mute();
    }
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (isEnded) {
      handleReplay();
      return;
    }
    setIsPlaying((p) => {
      const next = !p;
      if (next && !isMuted) {
        indianAudio.startAmbient();
      }
      return next;
    });
  };

  const handleReplay = () => {
    setCurrentTime(0);
    setIsEnded(false);
    lastBellSceneRef.current = -1;
    setIsPlaying(true);
    if (!isMuted) {
      indianAudio.playTempleBell(0.22);
      indianAudio.startAmbient();
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (nextMuted) {
        indianAudio.mute();
      } else {
        indianAudio.startAmbient();
      }
      return nextMuted;
    });
  };

  const jumpToScene = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(SCENE_STARTS.length - 1, idx));
    setCurrentTime(SCENE_STARTS[safeIdx]);
    setIsEnded(false);
    lastBellSceneRef.current = -1;
    if (hasStarted) setIsPlaying(true);
  };

  const handleShareClick = async () => {
    const ok = await onShare();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadVideo = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportProgress(0);
    setExportNotice('');
    // Pause live audio cleanly while exporting synced soundtrack
    indianAudio.mute();
    setIsPlaying(false);
    try {
      const { blob, ext } = await exportInvitationVideo(data, setExportProgress);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Our-Dream-Home-Gruha-Pravesham.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
      setExportNotice(`Saved as Our-Dream-Home-Gruha-Pravesham.${ext}`);
    } catch {
      setExportNotice('Could not export video in this browser. Try Chrome or Safari.');
    } finally {
      setIsExporting(false);
      window.setTimeout(() => setExportNotice(''), 4500);
    }
  };

  const sceneProgress = (idx: number): number => {
    const start = SCENE_STARTS[idx];
    const end = idx + 1 < SCENE_STARTS.length ? SCENE_STARTS[idx + 1] : TOTAL_VIDEO_SECONDS;
    if (currentTime <= start) return 0;
    if (currentTime >= end) return 100;
    return ((currentTime - start) / (end - start)) * 100;
  };

  return (
    <div
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-maroon-deep sm:py-5"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 30%, rgba(126, 36, 54, 0.72) 0%, rgba(44, 7, 15, 0.98) 65%, rgba(28, 4, 10, 1) 100%)',
      }}
    >
      {/* Subtle ambient background shimmer on desktop theater */}
      <FloatingPetals variant="gold-dust" density="light" className="pointer-events-none absolute inset-0 hidden sm:block" />

      {/* Main Theater Wrapper (Vertical 9:16 video card on desktop, edge-to-edge on mobile) */}
      <div className="relative flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:gap-10">
        {/* 9:16 Video Frame */}
        <div
          className="relative h-[100svh] w-full overflow-hidden bg-maroon-deep shadow-[0_32px_90px_-10px_rgba(0,0,0,0.75)] sm:h-[min(90svh,840px)] sm:w-auto sm:aspect-[9/16] sm:rounded-[30px] sm:border sm:border-gold-light/55"
        >
          {/* Floating Gold Petals & Dust Inside Video Canvas */}
          <FloatingPetals
            variant="mixed"
            density="light"
            className="pointer-events-none absolute inset-0 z-20"
          />

          {/* Decorative Gilded Inner Frame */}
          <div className="pointer-events-none absolute inset-2.5 z-20 rounded-[22px] border border-gold-light/30 sm:inset-3" />
          <FloralCornerOrnament
            className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-14 w-14 opacity-60 sm:h-16 sm:w-16"
            color="#E4C676"
          />
          <FloralCornerOrnament
            className="pointer-events-none absolute right-1.5 top-1.5 z-20 h-14 w-14 rotate-90 opacity-60 sm:h-16 sm:w-16"
            color="#E4C676"
          />

          {/* PRE-PLAY POSTER OVERLAY */}
          <AnimatePresence>
            {!hasStarted && (
              <motion.div
                key="video-poster"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-40 flex flex-col items-center justify-between px-6 py-12 text-center"
              >
                <img
                  src="./images/hero-entrance.jpg"
                  alt="Traditional Indian home entrance"
                  className="absolute inset-0 h-full w-full scale-105 object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(44, 8, 17, 0.82) 0%, rgba(56, 11, 22, 0.62) 48%, rgba(34, 6, 13, 0.92) 100%)',
                  }}
                />

                {/* Top Header */}
                <div className="relative z-10 flex flex-col items-center">
                  <span className="font-royal text-[11px] tracking-[0.32em] text-gold-shimmer uppercase">
                    ॥ శ్రీ గణేశాయ నమః ॥
                  </span>
                  <GaneshaCrest className="mt-2 h-14 w-12 drop-shadow-[0_4px_16px_rgba(233,207,139,0.5)]" />
                  <p className="mt-2 font-royal text-[10px] tracking-[0.3em] text-gold-light uppercase">
                    {data.ceremonyTitle} · Video Invitation
                  </p>
                </div>

                {/* Center Embossed Play Wax Seal */}
                <div className="relative z-10 flex flex-col items-center">
                  <motion.button
                    type="button"
                    onClick={() => handleStart(true)}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Play Video Invitation"
                    className="shimmer-sweep relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-shimmer shadow-[0_14px_40px_rgba(0,0,0,0.6),0_0_32px_rgba(233,207,139,0.5)]"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #F8E8B8 0%, #CFA64A 40%, #9A7121 80%, #6D4E13 100%)',
                    }}
                  >
                    <motion.span
                      animate={{ scale: [1, 1.28, 1], opacity: [0.55, 0, 0.55] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-shimmer"
                    />
                    <Play className="ml-1 h-9 w-9 fill-maroon-deep text-maroon-deep" />
                  </motion.button>

                  <h1 className="text-gold-foil-bright mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                    {data.title}
                  </h1>
                  <p className="mt-2 font-royal text-xs tracking-[0.16em] text-champagne-light uppercase">
                    {data.familyNames}
                  </p>
                  <p className="mt-1.5 font-sans text-xs text-blush/90">
                    {data.poojaDisplayDate} · {data.cityLabel}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="relative z-10 flex flex-col items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleStart(true)}
                    className="shimmer-sweep inline-flex items-center gap-2 rounded-full border border-gold-shimmer/80 bg-gold-gradient px-7 py-3 font-royal text-[11px] font-semibold tracking-[0.22em] text-maroon-deep uppercase shadow-gold"
                  >
                    <Volume2 className="h-4 w-4" />
                    Play With Music
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStart(false)}
                    className="font-sans text-[11px] tracking-[0.12em] text-champagne-light/80 underline-offset-4 hover:underline"
                  >
                    Play Silently
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ACTIVE 7-SCENE CINEMATIC VIDEO STAGE */}
          <div
            onClick={hasStarted && !isEnded ? handleTogglePlay : undefined}
            className="relative h-full w-full cursor-pointer select-none"
          >
            <AnimatePresence mode="sync">
              {activeScene === 0 && (
                <SceneWrapper key="s0">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 38%, #7E2235 0%, #4A0F1D 50%, #24050C 100%)',
                    }}
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute h-80 w-80 rounded-full border border-gold-light/20"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col items-center px-7 text-center"
                  >
                    <GaneshaCrest className="h-24 w-20 drop-shadow-[0_6px_24px_rgba(233,207,139,0.5)]" />
                    <span className="mt-4 font-royal text-xs tracking-[0.34em] text-gold-shimmer uppercase">
                      ॥ శ్రీ గణేశాయ నమః ॥
                    </span>
                    <GoldLotusDivider variant="light" className="my-4 h-6 w-48" />
                    <p className="font-script text-4xl leading-snug text-gold-shimmer">
                      {data.openingBlessing}
                    </p>
                  </motion.div>
                </SceneWrapper>
              )}

              {activeScene === 1 && (
                <SceneWrapper key="s1">
                  <motion.img
                    src="./images/hero-entrance.jpg"
                    alt="Decorated Indian home entrance"
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1.18 }}
                    transition={{ duration: 6.5, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(40, 7, 15, 0.72) 0%, rgba(44, 10, 18, 0.42) 45%, rgba(34, 6, 13, 0.88) 100%)',
                    }}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col items-center px-6 text-center"
                  >
                    <GaneshaCrest className="h-14 w-12" />
                    <span className="mt-2 font-royal text-[11px] tracking-[0.36em] text-gold-shimmer uppercase">
                      {data.ceremonyTitle}
                    </span>
                    <GoldLotusDivider variant="light" className="my-3 h-6 w-48" />
                    <h2 className="text-gold-foil-bright font-display text-5xl font-bold leading-[1.06] sm:text-6xl">
                      {data.title}
                    </h2>
                    <p className="mt-3 font-display text-xl italic text-ivory-light/95">
                      {data.subtitle}
                    </p>
                    <span className="mt-6 rounded-full border border-gold-light/55 bg-maroon-deep/65 px-4 py-1.5 font-royal text-[10px] tracking-[0.22em] text-gold-shimmer uppercase backdrop-blur-sm">
                      {data.poojaDisplayDate} · Hyderabad
                    </span>
                  </motion.div>
                </SceneWrapper>
              )}

              {activeScene === 2 && (
                <SceneWrapper key="s2">
                  <motion.img
                    src="./images/gallery-family.jpg"
                    alt="Sacred brass Kalasham blessing"
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1.16 }}
                    transition={{ duration: 6.5, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-maroon-deep/80" />
                  <motion.div
                    initial={{ opacity: 0, y: 26, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                    className="arch-top paper-texture relative z-10 mx-6 flex flex-col items-center border-2 border-gold-light/75 bg-ivory px-6 pb-9 pt-12 text-center shadow-2xl"
                  >
                    <span className="font-royal text-[10px] tracking-[0.28em] text-gold-antique uppercase">
                      {data.invitedByLabel}
                    </span>
                    <h2 className="mt-2 font-royal text-lg font-semibold leading-snug tracking-[0.08em] text-maroon sm:text-xl">
                      {data.familyNames}
                    </h2>
                    <GoldLotusDivider className="my-4 h-6 w-40" />
                    <p className="font-display text-lg italic leading-relaxed text-ink">
                      “{data.invitationMessage}”
                    </p>
                  </motion.div>
                </SceneWrapper>
              )}

              {activeScene === 3 && (
                <SceneWrapper key="s3">
                  <motion.img
                    src="./images/gallery-pooja.jpg"
                    alt="Luxury Indian Pooja room"
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1.15 }}
                    transition={{ duration: 7.5, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-maroon-deep/78" />
                  <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
                    <span className="font-royal text-[10px] tracking-[0.34em] text-gold-shimmer uppercase">
                      Save The Date
                    </span>
                    <h2 className="text-gold-foil-bright mt-1 font-display text-4xl font-semibold">
                      Auspicious Timings
                    </h2>
                    <GoldLotusDivider variant="light" className="my-3 h-6 w-44" />

                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                      className="mt-3 w-full rounded-2xl border border-gold-light/70 bg-ivory/95 px-5 py-5 text-maroon shadow-xl"
                    >
                      <span className="font-royal text-[10px] tracking-[0.26em] text-gold-antique uppercase">
                        Pooja Muhurtham
                      </span>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.poojaDisplayDate}
                      </p>
                      <p className="mt-0.5 font-sans text-xs font-medium text-ink-muted">
                        {data.poojaDisplayDay} · {data.poojaDisplayTime}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.75 }}
                      className="mt-4 w-full rounded-2xl border border-gold-light/70 bg-ivory/95 px-5 py-5 text-maroon shadow-xl"
                    >
                      <span className="font-royal text-[10px] tracking-[0.26em] text-gold-antique uppercase">
                        Lunch &amp; Celebrations
                      </span>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {data.lunchDisplayDate}
                      </p>
                      <p className="mt-0.5 font-sans text-xs font-medium text-ink-muted">
                        {data.lunchDisplayDay} · {data.lunchDisplayTime}
                      </p>
                    </motion.div>
                  </div>
                </SceneWrapper>
              )}

              {activeScene === 4 && (
                <SceneWrapper key="s4">
                  <motion.img
                    src="./images/gallery-living.jpg"
                    alt="Warm champagne Indian living room"
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1.14 }}
                    transition={{ duration: 7.0, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-maroon-deep/82" />
                  <div className="relative z-10 flex w-full flex-col items-center px-6">
                    <span className="font-royal text-[10px] tracking-[0.34em] text-gold-shimmer uppercase">
                      Order of Ceremonies
                    </span>
                    <h2 className="text-gold-foil-bright mt-1 font-display text-4xl font-semibold">
                      Sacred Timeline
                    </h2>
                    <GoldLotusDivider variant="light" className="my-3 h-6 w-44" />

                    <div className="mt-2 w-full space-y-3">
                      {data.timeline.slice(0, 4).map((ev, idx) => {
                        const Icon = timelineIcons[ev.icon] ?? Flower2;
                        return (
                          <motion.div
                            key={ev.id}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.55, delay: idx * 0.45 }}
                            className="flex items-center gap-3.5 rounded-2xl border border-gold-light/60 bg-ivory/95 px-4 py-3 text-left shadow-lg"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-maroon-gradient text-gold-shimmer">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="font-royal text-[9px] tracking-[0.2em] text-gold-antique uppercase">
                                {ev.dayDate} · {ev.time}
                              </p>
                              <p className="truncate font-display text-xl font-semibold text-maroon">
                                {ev.title}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </SceneWrapper>
              )}

              {activeScene === 5 && (
                <SceneWrapper key="s5">
                  <motion.img
                    src="./images/gallery-exterior.jpg"
                    alt="Luxury villa exterior at twilight"
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1.15 }}
                    transition={{ duration: 6.5, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(36, 6, 14, 0.72) 0%, rgba(36, 6, 14, 0.65) 50%, rgba(28, 4, 11, 0.94) 100%)',
                    }}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85 }}
                    className="relative z-10 flex w-full flex-col items-center px-6 text-center"
                  >
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light/70 bg-maroon-deep/75 text-gold-shimmer"
                    >
                      <MapPin className="h-5 w-5" />
                    </motion.div>
                    <span className="mt-2 font-royal text-[10px] tracking-[0.32em] text-gold-shimmer uppercase">
                      Venue &amp; Directions
                    </span>
                    <h2 className="mt-1 font-display text-3xl font-semibold text-ivory-light">
                      {data.venueAddressLine1}
                    </h2>
                    <p className="mt-1 font-sans text-xs text-champagne-light/90">
                      {data.venueAddressLine2}
                    </p>

                    <div className="mt-5 rounded-2xl border border-gold-light/70 bg-ivory p-3 shadow-2xl">
                      <QRCodeSVG
                        value={data.googleMapsUrl}
                        size={126}
                        bgColor="#FAF6EE"
                        fgColor="#4B101D"
                        level="M"
                      />
                    </div>

                    <a
                      href={data.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="shimmer-sweep mt-4 inline-flex items-center gap-2 rounded-full border border-gold-shimmer/80 bg-gold-gradient px-5 py-2.5 font-royal text-[10px] font-semibold tracking-[0.2em] text-maroon-deep uppercase shadow-gold"
                    >
                      Get Directions
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                </SceneWrapper>
              )}

              {activeScene === 6 && (
                <SceneWrapper key="s6">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 35%, #7B2032 0%, #480E1B 52%, #23040B 100%)',
                    }}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.0 }}
                    className="relative z-10 flex flex-col items-center px-6 text-center"
                  >
                    <GaneshaCrest className="h-16 w-14" />
                    <div className="mt-1 flex items-center gap-2">
                      <SacredDiyaIcon className="h-8 w-8" />
                      <span className="font-royal text-[10px] tracking-[0.3em] text-gold-light uppercase">
                        Subham Bhavatu
                      </span>
                      <SacredDiyaIcon className="h-8 w-8" />
                    </div>
                    <GoldLotusDivider variant="light" className="my-3 h-6 w-44" />

                    <h2 className="text-gold-foil-bright font-display text-3xl font-semibold leading-snug sm:text-4xl">
                      “{data.finalBlessingTitle}”
                    </h2>
                    <p className="mt-4 font-script text-4xl text-champagne-light">With love,</p>
                    <p className="mt-1 font-royal text-base font-medium tracking-[0.12em] text-gold-shimmer">
                      {data.familyNames}
                    </p>
                    <p className="mt-1 font-sans text-[11px] tracking-[0.16em] text-blush/85 uppercase">
                      {data.poojaDisplayDate} · {data.cityLabel}
                    </p>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
                    >
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="shimmer-sweep inline-flex items-center gap-1.5 rounded-full border border-gold-shimmer/80 bg-gold-gradient px-4 py-2 font-royal text-[10px] font-semibold tracking-[0.18em] text-maroon-deep uppercase shadow-gold"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Replay
                      </button>
                      <a
                        href={data.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/55 bg-white/10 px-4 py-2 font-royal text-[10px] tracking-[0.16em] text-ivory-light uppercase backdrop-blur-sm"
                      >
                        <MapPin className="h-3.5 w-3.5 text-gold-light" />
                        Maps
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleShareClick()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/55 bg-white/10 px-4 py-2 font-royal text-[10px] tracking-[0.16em] text-ivory-light uppercase backdrop-blur-sm"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Share'}
                      </button>
                    </div>
                  </motion.div>
                </SceneWrapper>
              )}
            </AnimatePresence>

            {/* Pause center glyph feedback */}
            <AnimatePresence>
              {hasStarted && !isPlaying && !isEnded && !isExporting && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-black/15"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-light/70 bg-maroon-deep/80 text-gold-shimmer backdrop-blur-sm">
                    <Play className="ml-1 h-7 w-7 fill-gold-shimmer" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* TOP STORY-STYLE SEGMENTED PROGRESS BAR */}
          {hasStarted && (
            <div className="absolute inset-x-4 top-4 z-30 flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                {SCENE_LABELS.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={`Jump to ${label}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      jumpToScene(idx);
                    }}
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/25 transition-transform hover:scale-y-150"
                  >
                    <div
                      className="h-full rounded-full bg-gold-shimmer transition-none"
                      style={{ width: `${sceneProgress(idx)}%` }}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between px-0.5 text-[10px] font-medium tracking-[0.18em] text-gold-shimmer/90 uppercase">
                <span className="font-royal drop-shadow">{SCENE_LABELS[activeScene]}</span>
                <span className="tabular-nums drop-shadow">
                  {formatTime(currentTime)} / {formatTime(TOTAL_VIDEO_SECONDS)}
                </span>
              </div>
            </div>
          )}

          {/* BOTTOM VIDEO CONTROLS BAR */}
          {hasStarted && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between gap-2 rounded-full border border-gold-light/45 bg-[#29050D]/85 px-3 py-2 text-gold-shimmer shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => jumpToScene(activeScene - 1)}
                  aria-label="Previous scene"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-light/55 bg-white/10 transition hover:bg-white/20"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => jumpToScene(activeScene + 1)}
                  aria-label="Next scene"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                  className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
                >
                  {isMuted ? <VolumeX className="h-4 w-4 opacity-75" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay invitation"
                  className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadVideo()}
                  disabled={isExporting}
                  aria-label="Download video file"
                  title="Download Video for WhatsApp"
                  className="flex h-8 items-center gap-1.5 rounded-full border border-gold-light/55 bg-gold-gradient px-3 text-[10px] font-semibold tracking-[0.12em] text-maroon-deep uppercase transition hover:scale-[1.03] disabled:opacity-60"
                >
                  {isExporting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden xs:inline sm:inline">
                    {isExporting ? `${exportProgress}%` : 'Video'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* VIDEO EXPORT PROGRESS OVERLAY */}
          <AnimatePresence>
            {isExporting && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-maroon-deep/92 px-8 text-center backdrop-blur-md"
              >
                <Loader2 className="h-10 w-10 animate-spin text-gold-shimmer" />
                <h3 className="mt-4 font-display text-3xl font-semibold text-gold-shimmer">
                  Creating Your HD Video
                </h3>
                <p className="mt-2 font-sans text-xs text-champagne-light/85">
                  Rendering all 7 scenes with temple bell &amp; classical Indian music ({exportProgress}%)… Please keep this tab open.
                </p>
                <div className="mt-5 h-2 w-full max-w-[240px] overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gold-gradient transition-all duration-300"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* EXPORT NOTIFICATION TOAST */}
          <AnimatePresence>
            {exportNotice && !isExporting && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="absolute inset-x-6 bottom-16 z-50 rounded-xl border border-gold-light/60 bg-maroon-deep/95 px-4 py-2.5 text-center font-sans text-xs text-gold-shimmer shadow-xl"
              >
                {exportNotice}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Side Action Panel (elegant, minimal, never distracts from the 9:16 video) */}
        <aside className="hidden w-72 flex-col items-start text-ivory lg:flex">
          <span className="font-royal text-[10px] tracking-[0.34em] text-gold-light uppercase">
            Royal Video Invitation
          </span>
          <h2 className="text-gold-foil-bright mt-2 font-display text-4xl font-semibold leading-tight">
            {data.title}
          </h2>
          <p className="mt-1 font-royal text-xs tracking-[0.14em] text-champagne-light/90 uppercase">
            {data.ceremonyTitle}
          </p>
          <GoldLotusDivider variant="light" className="my-4 h-5 w-44 opacity-80" />
          <p className="font-sans text-xs leading-relaxed text-champagne-light/80">
            Watch the 42-second animated video invite, share the link directly on WhatsApp, or download an HD vertical video file for WhatsApp Status &amp; family groups.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3">
            <button
              type="button"
              onClick={() => void handleDownloadVideo()}
              disabled={isExporting}
              className="shimmer-sweep inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-shimmer/80 bg-gold-gradient px-5 py-3 font-royal text-[11px] font-semibold tracking-[0.18em] text-maroon-deep uppercase shadow-gold transition hover:scale-[1.02] disabled:opacity-60"
            >
              {isExporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {isExporting ? `Exporting ${exportProgress}%` : 'Download HD Video'}
            </button>

            <button
              type="button"
              onClick={() => void handleShareClick()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-light/50 bg-white/10 px-5 py-3 font-royal text-[11px] tracking-[0.18em] text-ivory-light uppercase transition hover:bg-white/15"
            >
              {copied ? <Check className="h-4 w-4 text-gold-shimmer" /> : <Share2 className="h-4 w-4 text-gold-light" />}
              {copied ? 'Link Copied!' : 'Copy Share Link'}
            </button>

            <a
              href={data.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-light/35 bg-transparent px-5 py-2.5 font-sans text-xs text-champagne-light/90 transition hover:border-gold-light/65 hover:bg-white/5"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-light" />
              Open Venue in Google Maps
            </a>

            <button
              type="button"
              onClick={onOpenCustomize}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-light/25 bg-transparent px-5 py-2.5 font-sans text-xs text-champagne-light/75 transition hover:border-gold-light/55 hover:text-ivory"
            >
              <Pencil className="h-3.5 w-3.5 text-gold-light" />
              Edit Details &amp; Photos
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

const SceneWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className="absolute inset-0 flex items-center justify-center overflow-hidden"
  >
    {children}
  </motion.div>
);
