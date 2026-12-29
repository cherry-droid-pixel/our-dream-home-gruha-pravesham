export interface TimelineEvent {
  id: string;
  title: string;
  sanskritLabel: string;
  dayDate: string;
  time: string;
  description: string;
  icon: 'lotus' | 'home' | 'lamp' | 'utensils';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior' | 'Living Room' | 'Pooja Room' | 'Family Blessings';
  caption: string;
  src: string;
}

export interface InvitationData {
  openingBlessing: string;
  title: string;
  ceremonyTitle: string;
  subtitle: string;
  familyNames: string;
  invitedByLabel: string;
  invitationMessage: string;
  familyNote: string;
  poojaDateISO: string; // e.g. "2027-01-02T02:48:00+05:30"
  poojaDisplayDate: string;
  poojaDisplayDay: string;
  poojaDisplayTime: string;
  lunchDisplayDate: string;
  lunchDisplayDay: string;
  lunchDisplayTime: string;
  venueName: string;
  venueAddressLine1: string;
  venueAddressLine2: string;
  cityLabel: string;
  googleMapsUrl: string;
  googleMapsEmbedQuery: string;
  whatsappNumber: string; // International format without + (e.g. 919876543210)
  finalBlessingTitle: string;
  timeline: TimelineEvent[];
  gallery: GalleryItem[];
}

export interface RsvpEntry {
  id: string;
  guestName: string;
  guestCount: number;
  attendance: 'attending' | 'blessings';
  session: 'Both Ceremonies' | 'Gruha Pravesham Pooja' | 'Lunch & Celebrations';
  wishes: string;
  submittedAt: string;
}
