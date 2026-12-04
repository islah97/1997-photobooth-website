/**
 * English content. Must keep the same structure as ms.ts.
 *
 * CHECK BEFORE LAUNCH: testimonials and FAQ answers below are samples.
 */
import type ms from "./ms";

const en: typeof ms = {
  meta: {
    title: "The 1997 Photobooth | Luxury Photobooth for Exclusive Events",
    description:
      "Studio-grade portraits, instant prints and bespoke templates for weddings, galas and corporate events.",
  },
  nav: {
    experience: "Experience",
    gallery: "Gallery",
    packages: "Packages",
    faq: "FAQ",
    cta: "Book Your Date",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Back to top",
    language: "Choose language",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "The Exclusive Photobooth",
    titleStart: "Elevate your event with portraits of",
    titleAccent: "timeless luxury",
    subtitle:
      "A red-carpet experience for weddings, galas and corporate evenings. Studio lighting, instant prints and template artistry composed entirely around you.",
    primaryCta: "Reserve Your Date",
    secondaryCta: "Explore Packages",
    stripCaption: "Keepsake Edition",
  },
  highlights: {
    label: "What sets us apart",
    camera: "Studio-Grade DSLR & Flash",
    prints: "Instant Unlimited Prints",
    templates: "Bespoke Gold-Foil & Custom Templates",
    concierge: "Dedicated On-Site Concierge",
  },
  experience: {
    eyebrow: "The 1997 Experience",
    title: "Distinguished in every detail",
    subtitle:
      "Each element is considered so your guests feel celebrated, from the first pose to the print in their hands.",
    items: {
      portraits: {
        title: "Editorial Portraiture",
        text: "DSLR optics and studio flash deliver flattering skin tones and magazine-sharp images.",
      },
      prints: {
        title: "Instant Keepsakes",
        text: "Guests take home lab-quality prints throughout your booking, with no limit on quantity.",
      },
      design: {
        title: "Bespoke Design",
        text: "Templates tailored to your theme, palette and monogram, with optional gold accents.",
      },
      concierge: {
        title: "Dedicated Concierge",
        text: "A smartly dressed crew manages the queue, props and equipment so you can enjoy the evening.",
      },
    },
  },
  gallery: {
    eyebrow: "Curated Gallery",
    title: "Moments worth framing",
    subtitle: "A glimpse of our photo strips, booth settings and event atmosphere.",
    zoom: "Enlarge design",
    close: "Close",
    filterLabel: "Filter gallery",
    filters: {
      all: "All",
      strips: "Photo Strips",
      booth: "Booth Setups",
      moments: "Event Highlights",
    },
    captions: {
      studio: "Full studio lighting setup",
      camera: "Professional-grade optics",
      bouquet: "Bridal portrait",
      ballroom: "The grand ballroom",
      confetti: "Gala night",
      toast: "A toast among guests",
      wedding: "Celebrating the newlyweds",
      stripClassic: "Classic black-and-white photo strip",
      stripWedding: "Wedding photo strip",
    },
    sampleNote: "Placeholder photography, not our actual work.",
  },
  packages: {
    eyebrow: "Exclusive Packages",
    title: "Choose your experience",
    subtitle: "Three collections, each adaptable to the scale and style of your celebration.",
    popular: "Most Popular",
    from: "From",
    cta: "Book This Package",
    note: "Transport is charged according to your venue. Extra time is {price} per hour.",
    tiers: {
      twoR: {
        name: "2R Unlimited",
        tagline: "Classic photo strips for every guest",
        features: [
          "3 hours of photobooth service",
          "Unlimited 2R prints",
          "Free custom photo strip",
          "Free cloud storage",
          "Free props",
        ],
      },
      polaroid: {
        name: "Polaroid Style",
        tagline: "A relaxed instant-frame look",
        features: [
          "3 hours of photobooth service",
          "Unlimited Polaroid prints",
          "Custom frame design",
          "Softcopy link",
          "Trendy props",
        ],
      },
      fourR: {
        name: "4R Postcard",
        tagline: "Large postcard-sized prints",
        features: [
          "3 hours of photobooth service",
          "Glossy 4R prints",
          "Custom overlay",
          "Instant softcopy",
          "Full prop set",
        ],
      },
    },
  },
  process: {
    eyebrow: "The Booking Process",
    title: "Three effortless steps",
    steps: [
      {
        title: "Lock Your Date",
        text: "Fill in the online booking form, choose your package and date, then secure it with a deposit.",
      },
      {
        title: "Bespoke Template Design",
        text: "We design your template around the event theme and refine it until you are delighted.",
      },
      {
        title: "Red-Carpet Experience",
        text: "Our crew arrives early, sets the stage and hosts your guests all event long.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Words",
    title: "Trusted with milestone moments",
    ratingLabel: "5 out of 5 stars",
    sampleNote: "Sample testimonials. To be replaced with genuine client reviews.",
    items: [
      {
        quote:
          "Our guests couldn't stop complimenting it. The prints were beautiful and the gold template matched our dais perfectly.",
        author: "Sample Couple",
        role: "Wedding Celebration",
      },
      {
        quote:
          "A polished, well-organised crew. The booth became the highlight of our annual dinner.",
        author: "Sample Event Planner",
        role: "Corporate Gala",
      },
      {
        quote:
          "Seamless from design to event day. The image quality felt like a true studio session.",
        author: "Sample Bride",
        role: "Wedding Reception",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Good to know",
    items: [
      {
        question: "How long does setup take?",
        answer:
          "Our crew arrives about 60 to 90 minutes before your session. Setup time is not counted within your package hours.",
      },
      {
        question: "How much space do you need?",
        answer:
          "We recommend at least 2.5m x 2.5m with a 13A power socket close by.",
      },
      {
        question: "Can guests get digital copies?",
        answer:
          "Yes. Guests simply scan a QR code to download their softcopies instantly.",
      },
      {
        question: "Do you cover outstation events?",
        answer:
          "We do. Travel and accommodation charges may apply depending on the venue. Contact us for a quotation.",
      },
      {
        question: "How do I confirm a booking?",
        answer:
          "Fill in the online booking form with your date and venue. Your date is locked as soon as the deposit is received.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Limited Dates",
    title: "Make your celebration unforgettable",
    subtitle: "Tell us your date. We will take care of the rest, meticulously.",
    button: "Reserve Your Date",
  },
  footer: {
    tagline: "Luxury portraiture that never dates.",
    serviceAreaLabel: "Service Area",
    followLabel: "Follow",
    contactLabel: "Contact",
    rights: "All rights reserved.",
    visitorsToday: "Visitors today",
    visitorsMonth: "This month",
  },
  backToTop: "Back to top",
  whatsapp: {
    label: "Chat with us on WhatsApp",
    message: "Hello, I have an enquiry about The 1997 Photobooth.",
  },
};

export default en;
