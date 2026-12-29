import { useEffect, useState } from 'react';
import {
  DEFAULT_INVITATION,
  buildShareableUrl,
  decodeInvitationFromHash,
} from './data/defaultInvitation';
import { InvitationData } from './types/invitation';
import { indianAudio } from './utils/audioEngine';
import { CinematicOpening } from './components/CinematicOpening';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { TimelineSection } from './components/TimelineSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { FooterBlessing } from './components/FooterBlessing';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { FloatingControls } from './components/FloatingControls';
import { FloatingPetals } from './components/FloatingPetals';

const STORAGE_DATA_KEY = 'gruha_pravesham_invitation_v1';

function loadInitialInvitation(): InvitationData {
  const fromHash = decodeInvitationFromHash();
  if (fromHash) return fromHash;
  try {
    const saved = localStorage.getItem(STORAGE_DATA_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<InvitationData>;
      return {
        ...DEFAULT_INVITATION,
        ...parsed,
        timeline:
          Array.isArray(parsed.timeline) && parsed.timeline.length > 0
            ? parsed.timeline
            : DEFAULT_INVITATION.timeline,
        gallery:
          Array.isArray(parsed.gallery) && parsed.gallery.length > 0
            ? parsed.gallery
            : DEFAULT_INVITATION.gallery,
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_INVITATION;
}

export function App() {
  const [data, setData] = useState<InvitationData>(loadInitialInvitation);
  const [showOpening, setShowOpening] = useState(true);
  const [openingKey, setOpeningKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'details' | 'venue' | 'gallery'>('details');

  // Save customizations locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
    } catch {
      // ignore quota exceeded for large photos
    }
    document.title = `${data.title} – ${data.ceremonyTitle}`;
  }, [data]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => indianAudio.dispose();
  }, []);

  const handleEnterFromOpening = (withMusic: boolean) => {
    if (withMusic) {
      indianAudio.playTempleBell(0.24);
      indianAudio.startAmbient();
      setIsMusicPlaying(true);
    }
    window.setTimeout(() => {
      setShowOpening(false);
    }, 1800);
  };

  const handleToggleMusic = () => {
    const playing = indianAudio.toggle();
    setIsMusicPlaying(playing);
  };

  const handleRingBell = () => {
    indianAudio.playTempleBell(0.22);
  };

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpeningKey((k) => k + 1);
    setShowOpening(true);
  };

  const handleResetData = () => {
    setData(DEFAULT_INVITATION);
    try {
      localStorage.removeItem(STORAGE_DATA_KEY);
      if (window.location.hash.includes('invite=')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // ignore
    }
  };

  const handleShare = async (): Promise<boolean> => {
    const url = buildShareableUrl(data, true);
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${data.title} – ${data.ceremonyTitle}`,
          text: `Warmly inviting you to our ${data.ceremonyTitle} ceremony — ${data.familyNames}.`,
          url,
        });
        return true;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="relative min-h-screen bg-ivory text-ink">
      {/* Subtle Ambient Floating Petals Across Main Site */}
      {!showOpening && (
        <FloatingPetals
          variant="petals"
          density="light"
          className="fixed inset-0 z-30"
        />
      )}

      {/* Full-Screen Cinematic Envelope Opening */}
      {showOpening && (
        <CinematicOpening
          key={openingKey}
          openingBlessing={data.openingBlessing}
          title={data.title}
          ceremonyTitle={data.ceremonyTitle}
          familyNames={data.familyNames}
          poojaDisplayDate={data.poojaDisplayDate}
          onEnter={handleEnterFromOpening}
        />
      )}

      {/* Main Seamless Invitation Experience */}
      <main>
        <HeroSection
          title={data.title}
          ceremonyTitle={data.ceremonyTitle}
          subtitle={data.subtitle}
          familyNames={data.familyNames}
          poojaDisplayDate={data.poojaDisplayDate}
          cityLabel={data.cityLabel}
        />

        <EventDetailsSection data={data} />

        <CountdownSection
          targetISO={data.poojaDateISO}
          poojaDisplayDay={data.poojaDisplayDay}
          poojaDisplayDate={data.poojaDisplayDate}
          poojaDisplayTime={data.poojaDisplayTime}
        />

        <TimelineSection events={data.timeline} />

        <GallerySection
          items={data.gallery}
          onOpenCustomizeGallery={() => {
            setDrawerTab('gallery');
            setIsDrawerOpen(true);
          }}
        />

        <LocationSection data={data} />
      </main>

      <FooterBlessing
        data={data}
        onReplayOpening={handleReplayOpening}
        onRingBell={handleRingBell}
      />

      {/* Sleek Floating Controls (Music, Bell, Edit, Share) */}
      {!showOpening && (
        <FloatingControls
          isPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          onRingBell={handleRingBell}
          onOpenCustomize={() => {
            setDrawerTab('details');
            setIsDrawerOpen(true);
          }}
          onShare={handleShare}
        />
      )}

      {/* Personalize / Editable Event Details Drawer */}
      <CustomizeDrawer
        isOpen={isDrawerOpen}
        initialTab={drawerTab}
        data={data}
        onChange={setData}
        onReset={handleResetData}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
