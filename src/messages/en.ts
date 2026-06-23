export const en = {
  nav: {
    horses: "Horses",
    leasing: "Leasing",
    faq: "FAQ",
    contact: "Contact",
    enquire: "Enquire",
  },
  hero: {
    eyebrow: "The first horse leasing in Sicily",
    headline: "Ride under the Sicilian sun, all year round.",
    sub: "Lease a horse in Sicily — from leisure hacks to competition partners, all care included.",
    ctaPrimary: "Find your horse",
    ctaSecondary: "WhatsApp us a riding video",
  },
  common: {
    from: "from",
    perMonth: "/month",
    viewHorse: "View",
    learnMore: "Learn more",
    whatsapp: "WhatsApp",
    email: "Email",
    phone: "Phone",
    availability: {
      available: "Available",
      booked: "Booked",
      waitlist: "Waitlist",
    },
  },
  sections: {
    whySicily: "Why lease in Sicily",
    leaseTypes: "Choose your lease",
    featuredHorses: "Meet our horses",
    allHorses: "Meet all our horses",
    howItWorks: "How leasing works",
    whatsIncluded: "What's included",
    team: "Meet the team",
    reviews: "What our riders say",
    faq: "Questions, answered",
    enquire: "Start your enquiry",
  },
  whatsIncluded: {
    includedTitle: "Included in your lease",
    youArrangeTitle: "What you arrange",
    included: [
      "Veterinary checks",
      "Farrier",
      "Arena access",
      "Weekly training sessions",
    ],
    youArrange: [
      "Personal insurance",
      "Competition entry fees",
      "Your own riding kit",
    ],
  },
  form: {
    name: "Your name",
    email: "Email",
    whatsapp: "WhatsApp number",
    level: "Your riding level",
    discipline: "Preferred discipline",
    tier: "Lease type",
    duration: "Preferred duration",
    goals: "Your goals",
    video: "Link to a short riding video",
    videoHelp:
      "To match you with the right horse, share a short video of you riding (YouTube, Instagram, Drive…).",
    submit: "Send enquiry",
    success: "Thank you — we'll be in touch very soon.",
    durationMonths: "{n} months",
  },
  footer: {
    tagline: "Horse Leasing in Sicily",
    rights: "All rights reserved",
    designed: "Designed in Sicily",
  },
} as const;

// Internal narrow (literal) shape of the English source. The public,
// locale-agnostic `Dictionary` type lives in `@/lib/i18n` (widened `Messages`).
export type EnDictionary = typeof en;
