import { InvitationData, RsvpEntry } from '../types/invitation';

export const DEFAULT_INVITATION: InvitationData = {
  openingBlessing: 'With the blessings of the Almighty...',
  title: 'Our Dream Home',
  ceremonyTitle: 'Gruha Pravesham',
  subtitle: 'A New Beginning, A Lifetime of Memories.',
  familyNames: 'Mr. Dhanavath Krishna & Mrs. Sravani',
  invitedByLabel: 'Cordially Invited By',
  invitationMessage:
    'Our dream home is finally a reality. With grateful hearts and the blessings of our loved ones, we invite you to celebrate this beautiful milestone and bless our new nest.',
  familyNote:
    'With immense happiness and gratitude, we invite you to be part of our new journey as we step into our dream home. Your gracious presence and heartfelt blessings will make this occasion truly special.',
  poojaDateISO: '2027-01-02T02:48:00+05:30',
  poojaDisplayDate: '02 January 2027',
  poojaDisplayDay: 'Saturday',
  poojaDisplayTime: '2:48 AM Muhurtham',
  lunchDisplayDate: '03 January 2027',
  lunchDisplayDay: 'Sunday',
  lunchDisplayTime: '12:00 PM Onwards',
  venueName: 'Our New Residence',
  venueAddressLine1: 'Neeladri Nagar, Injapur – Torur Road',
  venueAddressLine2: 'Hayath Nagar, Hyderabad, Telangana',
  cityLabel: 'Hayath Nagar, Hyderabad',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Neeladri+Nagar+Injapur+Torur+Road+Hayath+Nagar+Hyderabad',
  googleMapsEmbedQuery:
    'Neeladri Nagar, Injapur Torur Road, Hayath Nagar, Hyderabad, Telangana',
  whatsappNumber: '',
  finalBlessingTitle: 'Your presence is our greatest blessing.',
  timeline: [
    {
      id: 'ganapathi-pooja',
      title: 'Ganapathi Pooja',
      sanskritLabel: 'Vighnaharta Avahanam',
      dayDate: 'Saturday · 02 Jan 2027',
      time: '02:15 AM',
      description:
        'Invoking Lord Sri Maha Ganapathi to bless our new abode with peace, harmony, and auspicious beginnings.',
      icon: 'lotus',
    },
    {
      id: 'gruha-pravesham',
      title: 'Gruha Pravesham',
      sanskritLabel: 'Subha Muhurtham',
      dayDate: 'Saturday · 02 Jan 2027',
      time: '02:48 AM',
      description:
        'Stepping across the decorated threshold with sacred Kalasham, milk-boiling ritual, and prayers for eternal warmth.',
      icon: 'home',
    },
    {
      id: 'satyanarayana-vratham',
      title: 'Satyanarayana Swamy Vratham',
      sanskritLabel: 'Katha & Deeparadhana',
      dayDate: 'Saturday · 02 Jan 2027',
      time: '08:30 AM',
      description:
        'Sacred morning Vratham, Mangala Harathi, and prasadam offered in gratitude for our family and well-wishers.',
      icon: 'lamp',
    },
    {
      id: 'lunch-celebrations',
      title: 'Lunch & Celebrations',
      sanskritLabel: 'Anandam & Fellowship',
      dayDate: 'Sunday · 03 Jan 2027',
      time: '12:00 PM',
      description:
        'A joyful traditional South Indian feast filled with laughter, music, heartfelt stories, and treasured family moments.',
      icon: 'utensils',
    },
  ],
  gallery: [
    {
      id: 'exterior',
      title: 'The Grand Façade',
      category: 'Exterior',
      caption: 'A timeless ivory and sandstone sanctuary illuminated with festive diyas.',
      src: './images/gallery-exterior.jpg',
    },
    {
      id: 'living',
      title: 'Warmth of Welcome',
      category: 'Living Room',
      caption: 'Sunlit champagne interiors crafted for gatherings and lifelong memories.',
      src: './images/gallery-living.jpg',
    },
    {
      id: 'pooja',
      title: 'The Sacred Sanctum',
      category: 'Pooja Room',
      caption: 'Carved teakwood mandapam where morning prayers and brass lamps glow.',
      src: './images/gallery-pooja.jpg',
    },
    {
      id: 'family',
      title: 'Auspicious Blessings',
      category: 'Family Blessings',
      caption: 'Sacred Kalasham, kumkum, jasmine & family warmth — upload your own portraits in Customize.',
      src: './images/gallery-family.jpg',
    },
  ],
};

export const SAMPLE_BLESSINGS: RsvpEntry[] = [
  {
    id: 'sample-1',
    guestName: 'Ramesh & Lakshmi Family',
    guestCount: 4,
    attendance: 'attending',
    session: 'Both Ceremonies',
    wishes: 'Heartiest congratulations! May Lord Ganesha fill your beautiful new home with endless peace, prosperity, and joy.',
    submittedAt: '2026-12-27',
  },
  {
    id: 'sample-2',
    guestName: 'Dr. Kavitha & Suresh',
    guestCount: 2,
    attendance: 'attending',
    session: 'Lunch & Celebrations',
    wishes: 'So happy to witness this milestone! Excited to celebrate with you and bless your dream home.',
    submittedAt: '2026-12-28',
  },
];

// Shareable URL encoding (compact safe base64 of edited text fields; omits custom uploaded data-URLs)
export function encodeInvitationToHash(data: InvitationData): string {
  try {
    const shareable = {
      ...data,
      gallery: data.gallery.map((g) => ({
        ...g,
        src: g.src.startsWith('data:') ? './images/gallery-family.jpg' : g.src,
      })),
    };
    const json = JSON.stringify(shareable);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `#invite=${base64}`;
  } catch {
    return '';
  }
}

export function decodeInvitationFromHash(): InvitationData | null {
  try {
    const hash = window.location.hash;
    if (!hash || !hash.includes('invite=')) return null;
    const raw = hash.split('invite=')[1].split('&')[0];
    if (!raw) return null;
    const padded = raw.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + '='.repeat(padLen));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<InvitationData>;
    return {
      ...DEFAULT_INVITATION,
      ...parsed,
      timeline: Array.isArray(parsed.timeline) && parsed.timeline.length > 0
        ? parsed.timeline
        : DEFAULT_INVITATION.timeline,
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0
        ? parsed.gallery
        : DEFAULT_INVITATION.gallery,
    };
  } catch {
    return null;
  }
}

export function buildShareableUrl(data: InvitationData, includeCustomHash = true): string {
  const base = window.location.href.split('#')[0];
  if (!includeCustomHash) return base;
  return `${base}${encodeInvitationToHash(data)}`;
}
