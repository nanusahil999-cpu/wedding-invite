/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customize names, dates, venue, family details,
 * WhatsApp RSVP number, and wedding events. No component edits required.
 */

export const weddingConfig = {
  // Couple Names
  groomName: "Sahil",
  brideName: "Shivani",

  // Primary Wedding Date & Time (ISO 8601 format with timezone offset)
  // Example: '2027-02-09T11:00:00+05:30' (IST)
  weddingDate: "2027-02-15T09:30:00+05:30",
  eventTime: "09:30 AM Onwards",

  // Main Venue Details
  venueName: "Meera Hotel and Banquet Panchrukhi",
  venueAddress: "Meera Hotel and Banquet Panchrukhi",
  mapsLink: "https://maps.app.goo.gl/3e4RayXDptcB6MQTA",
  latitude: 32.0587574,
  longitude: 76.5645057,

  // Host Family Names
  familyNamesGroom: "Smt. Sandla Devi & Late Shri Anil Kumar",
  familyNamesBride: "Smt. Kushla & Shri Vijay Dogra",

  // WhatsApp RSVP Number (country code + number, NO "+" or spaces)
  // Example: '919876543210' for +91 98765 43210
  whatsappNumber: '919876543210',

  // Couple Photo & Tagline (shown in "The Couple" section)
  couplePhoto: '/images/1.png',
  coupleTagline:
    'Two souls, one sacred journey — bound by love, laughter, and blessings.',

  // Event Scene Images (swap with your own .jpg/.png photos in public/images/)
  eventImages: {
    ganesha: '/images/ganesha-art.jpg',
    mehendi: '/images/mehendi.svg',
    haldi: '/images/haldi-ceremony.png',
    sangeet: '/images/sangeet-ceremony.png',
    baraat: '/images/baraat.svg',
    vivah: '/images/vivah.svg',
  },

  // 3D Models & Fallback Images (swap paths here without editing components)
  models: {
    ganesha: {
      glb: '/models/ganesha.glb',
      poster: '/images/ganesha.png',
      fallback: '/images/ganesha.png',
      alt: '3D golden idol of Lord Ganesha',
    },
    couple: {
      glb: '/models/couple.glb',
      groomGlb: '/models/groom.glb',
      brideGlb: '/models/bride.glb',
      useSplitModels: true, // Uses groom.glb & bride.glb side-by-side, falls back to couple.glb
      poster: '/images/couple.png',
      fallback: '/images/couple.png',
      alt: '3D Indian wedding couple in traditional attire',
    },
    horse: '/models/horse.glb',
    dholPlayer: '/models/dhol-player.glb',
    dancers: '/models/dancers.glb',
    priest: '/models/priest.glb',
    mehendiArtist: '/models/mehendi-artist.glb',
    baraati: '/models/baraati.glb',
  },

  // Marketing / Agency Branding (shown as a sleek top bar & footer CTA)
  marketing: {
    enabled: false,
    brandName: 'Dhrumil Patel',
    tagline: 'Want a luxury 3D wedding invitation like this?',
    whatsappNumber: '919512721508', // Your business WhatsApp (country code + number, no +)
    prefillMessage:
      'Hi Dhrumil Patel! I saw the Meet & Happy royal wedding invitation and want to get a custom digital invitation made.',
  },

  // Wedding Events Timeline
  events:   [
    {
      "name": "Haldi",
      "date": "15 February 2027, Monday",
      "time": "10:00 AM Onwards",
      "venue": "Vill. Amb Salehter, Jawalamukhi"
    },
    {
      "name": "Sangeet",
      "date": "15 February 2027, Monday",
      "time": "7:00 PM Onwards",
      "venue": "Vill. Amb Salehter, Jawalamukhi"
    },
    {
      "name": "Baraat",
      "date": "16 February 2027, Tuesday",
      "time": "4:00 PM",
      "venue": "From Jawalamukhi, Himachal Pradesh to Panchrukhi, Himachal Pradesh"
    },
    {
      "name": "Dhaam",
      "date": "17 February 2027, Wednesday",
      "time": "1:00 PM Onwards",
      "venue": "Vill. Amb Salehter, Jawalamukhi"
    }
  ],
};
