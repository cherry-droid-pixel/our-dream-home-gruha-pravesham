import { useEffect, useState } from 'react';
import {
  DEFAULT_INVITATION,
  buildShareableUrl,
  decodeInvitationFromHash,
} from './data/defaultInvitation';
import { InvitationData } from './types/invitation';
import { indianAudio } from './utils/audioEngine';
import { VideoInvitation } from './components/VideoInvitation';
import { CustomizeDrawer } from './components/CustomizeDrawer';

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
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
    } catch {
      // ignore quota exceeded for large photos
    }
    document.title = `${data.title} – ${data.ceremonyTitle} Video Invitation`;
  }, [data]);

  useEffect(() => {
    return () => indianAudio.dispose();
  }, []);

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
          title: `${data.title} – ${data.ceremonyTitle} Video Invitation`,
          text: `Watch our ${data.ceremonyTitle} video invitation — ${data.familyNames}.`,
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
    <div className="min-h-[100svh] w-full bg-maroon-deep text-ink">
      <VideoInvitation
        data={data}
        onOpenCustomize={() => setIsDrawerOpen(true)}
        onShare={handleShare}
      />

      <CustomizeDrawer
        isOpen={isDrawerOpen}
        data={data}
        onChange={setData}
        onReset={handleResetData}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
