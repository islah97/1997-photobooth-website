/**
 * Business settings. Edit this file to make the site yours.
 * All page wording lives in src/content/ms.ts and src/content/en.ts.
 */
export const site = {
  name: "The 1997 Photobooth",

  /** Your live domain, e.g. "https://the1997photobooth.com". Used for search and social links. */
  url: "https://1997-photobooth-website.vercel.app",

  /*
   * The booking system (its admin) supplies the WhatsApp number, packages, prices,
   * extra hour price and logo. The values here show only when it cannot be reached.
   */

  /** WhatsApp number for enquiries, with country code, digits only. */
  whatsappNumber: "601111401556",

  /** Booking system that every "book" button opens. */
  bookingUrl: "https://the1997photobooth-system.vercel.app/",

  /** Visitor statistics at cloud.umami.is. This ID is public. */
  umamiWebsiteId: "b3445c55-ac73-4a19-b25f-1d22bde42cac",

  /** TODO: your Instagram profile link. */
  instagramUrl: "https://www.instagram.com/",

  /** TODO: your Threads profile link. */
  threadsUrl: "https://www.threads.com/",

  /** TODO: your TikTok profile link. */
  tiktokUrl: "https://www.tiktok.com/",

  /** The areas you serve. */
  serviceArea: {
    ms: "Kuantan, Pekan, Temerloh, Genting & kawasan sekitarnya",
    en: "Kuantan, Pekan, Temerloh, Genting & surrounding areas",
  },

  prices: {
    twoR: "RM 750",
    polaroid: "RM 880",
    fourR: "RM 1,450",
  },
  extraHourPrice: "RM 150",

  logo: { src: "/images/logo.png", width: 462, height: 288 },

  /**
   * The picture shown when the link is shared (WhatsApp, Facebook and so on) is drawn
   * from the booking system's logo. This ready-made one shows when there is no logo.
   */
  shareImage: { src: "/images/share.png", width: 1200, height: 630 },

  /** The package marked as most popular: "twoR", "polaroid" or "fourR". */
  featuredPackage: "twoR",

  /**
   * Shows the "sample" notes under testimonials and the gallery.
   * Set to false only after the testimonials and photos are real.
   */
  showSampleNotices: true,
};

/**
 * Placeholder photography (Unsplash). To use your own, drop files into
 * public/images and change the paths here.
 */
export const images = {
  heroStrips: [
    ["/images/strip-portrait-1.jpg", "/images/strip-portrait-2.jpg", "/images/strip-portrait-3.jpg"],
    ["/images/strip-couple-garden.jpg", "/images/strip-hands.jpg", "/images/strip-couple-walk.jpg"],
    ["/images/strip-portrait-4.jpg", "/images/strip-portrait-5.jpg", "/images/strip-portrait-6.jpg"],
  ],
  gallery: {
    studio: "/images/studio-lights.jpg",
    camera: "/images/studio-camera.jpg",
    bouquet: "/images/event-bouquet.jpg",
    ballroom: "/images/event-ballroom.jpg",
    confetti: "/images/event-confetti.jpg",
    toast: "/images/event-toast.jpg",
    wedding: "/images/event-wedding.jpg",
  },
};
