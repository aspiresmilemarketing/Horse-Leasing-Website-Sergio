export type LeaseTier = {
  id: "half" | "full" | "sport";
  name: string;
  priceFrom: number;
  blurb: string;
  includes: string[];
  durationsMonths: number[];
  icon: "half" | "full" | "trophy";
};

export const leaseTiers: LeaseTier[] = [
  {
    id: "half",
    name: "Half Lease",
    priceFrom: 280,
    blurb:
      "Share the joy of a horse with 3 riding days per week — perfect for getting started without full commitment.",
    includes: [
      "3 scheduled riding days per week",
      "Full arena and round-pen access",
      "One weekly group lesson with a FISE instructor",
      "Shared daily care (feed, turnout, basic grooming)",
      "Use of communal tack if needed",
      "WhatsApp support from the yard team",
    ],
    durationsMonths: [3, 6, 12],
    icon: "half",
  },
  {
    id: "full",
    name: "Full Lease",
    priceFrom: 520,
    blurb:
      "Your horse, your schedule — exclusive daily access with complete professional care included.",
    includes: [
      "Exclusive 7-day-per-week access",
      "Full livery care (feed, turnout, stabling, daily grooming)",
      "Scheduled veterinary wellness checks (twice yearly)",
      "Farrier visits every 6–8 weeks",
      "One weekly private training session",
      "Arena, trail, and cross-country course access",
      "Personalised feeding and exercise plan",
    ],
    durationsMonths: [3, 6, 12],
    icon: "full",
  },
  {
    id: "sport",
    name: "Sport / Competition",
    priceFrom: 780,
    blurb:
      "Everything you need to compete — a tuned athlete, expert coaching, and show-day logistics handled for you.",
    includes: [
      "Competition-ready horse matched to your level and discipline",
      "Two weekly coaching sessions (flatwork + jumping or dressage)",
      "Full livery care with sport-horse nutrition programme",
      "Show-entry administration and transport coordination",
      "Veterinary and farrier care on a sport-horse schedule",
      "Video analysis of training and competition rounds",
      "Access to all facilities including cross-country course",
    ],
    durationsMonths: [3, 6, 12],
    icon: "trophy",
  },
];
