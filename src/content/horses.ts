export type Availability = "available" | "booked" | "waitlist";

export type Horse = {
  slug: string;
  name: string;
  breed: string;
  age: number;
  heightCm: number;
  sex: "Mare" | "Gelding" | "Stallion";
  level: string;
  disciplines: string[];
  pedigreeNote?: string;
  personality: string;
  suitableFor: string;
  availability: Availability;
  images: string[];
};

export const horses: Horse[] = [
  {
    slug: "etna",
    name: "Etna",
    breed: "Sella Italiano",
    age: 9,
    heightCm: 168,
    sex: "Gelding",
    level: "1.20m–1.30m competition",
    disciplines: ["showjumping", "eventing"],
    pedigreeNote: "Sired by Kannan out of a Voltaire dam; approved Sella Italiano studbook.",
    personality:
      "Bold and scopey with an electric hind end — Etna locks onto a fence from six strides out and rarely touches a pole. Off the clock he's surprisingly mellow, happy to stand on the cross-ties while kids walk past. He can be sharp on a windy day, so he rewards a rider who stays soft in the hand.",
    suitableFor:
      "Ambitious amateurs or young riders competing at 1.20m+ who want a horse that will teach them to sit still and trust the stride.",
    availability: "available",
    images: [
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534773728080-33d31da27ae5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "nebrodi-star",
    name: "Nebrodi Star",
    breed: "Sanfratellano",
    age: 11,
    heightCm: 155,
    sex: "Gelding",
    level: "Leisure / trail / light dressage",
    disciplines: ["trail", "leisure", "dressage"],
    personality:
      "Rock-steady on mountain paths where other horses balk — this is a breed that grew up navigating the Nebrodi slopes. Star is endlessly patient with nervous riders and has a slow, rocking-chair canter that builds confidence. He can be a bit stubborn at the gate when he decides the ride is over, but a cluck and a squeeze fix that quickly.",
    suitableFor:
      "First-time leasers, returning riders rebuilding confidence, or anyone who wants to explore Sicily's trails on a sure-footed native horse.",
    availability: "available",
    images: [
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1450052590821-8bf91254a313?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "dolce-vita",
    name: "Dolce Vita",
    breed: "KWPN (Dutch Warmblood)",
    age: 7,
    heightCm: 172,
    sex: "Mare",
    level: "Medium-level dressage (Prix St. Georges schooling)",
    disciplines: ["dressage"],
    pedigreeNote: "By Vivaldi out of a Ferro mare; KWPN registered with premium foal designation.",
    personality:
      "Dolce Vita moves like silk — elastic trot extensions that feel effortless from the saddle. She's sensitive to leg aids, which makes her wonderfully responsive but means she isn't forgiving if a rider bounces. She loves her post-ride massage and will lean into the curry comb like a Labrador.",
    suitableFor:
      "Intermediate to advanced dressage riders working toward medium-tour movements who appreciate a forward-thinking, expressive mare.",
    availability: "booked",
    images: [
      "https://images.unsplash.com/photo-1490604001847-b712b0c2f967?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534773728080-33d31da27ae5?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "maestrale",
    name: "Maestrale",
    breed: "Anglo-Arab",
    age: 13,
    heightCm: 162,
    sex: "Gelding",
    level: "1.10m jumping / all-rounder",
    disciplines: ["showjumping", "trail", "leisure"],
    pedigreeNote: "Anglo-Arab bred in Sardinia; TB sire crossed with Arab dam for stamina and agility.",
    personality:
      "The yard clown — Maestrale unties cross-ties, steals hats, and nickers at every passing rider hoping for a carrot. Under saddle he's all business: adjustable, careful, and brave enough to jump solid cross-country fences without batting an eye. He tends to get strong on long gallops, so riders need an independent seat.",
    suitableFor:
      "Versatile riders who want one horse for arena work and weekend trail rides through the Sicilian countryside.",
    availability: "available",
    images: [
      "https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "sirocco",
    name: "Sirocco",
    breed: "Hanoverian",
    age: 6,
    heightCm: 175,
    sex: "Stallion",
    level: "1.30m competition / young horse prospect",
    disciplines: ["showjumping"],
    pedigreeNote: "By Stakkato Gold, dam by Contender; Hanoverian premium stallion grading.",
    personality:
      "Sirocco is raw talent wrapped in 17 hands of chestnut. He's careful to a fault — almost over-thinking each fence — which makes him incredibly scopey but occasionally spooky at fillers he hasn't seen before. He bonds deeply with his regular rider and visibly relaxes once trust is established. Needs a confident pilot, not a heavy hand.",
    suitableFor:
      "Experienced competition riders aiming at 1.30m and above who want a serious sport horse with Grand-Prix potential.",
    availability: "waitlist",
    images: [
      "https://images.unsplash.com/photo-1450052590821-8bf91254a313?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490604001847-b712b0c2f967?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "cannoli",
    name: "Cannoli",
    breed: "Sella Italiano x Sanfratellano",
    age: 10,
    heightCm: 160,
    sex: "Mare",
    level: "Beginner-friendly / light schooling",
    disciplines: ["leisure", "dressage", "trail"],
    personality:
      "Named after Sicily's sweetest export, Cannoli lives up to it. She has a bomb-proof walk through traffic, dogs, and tractors, and a soft mouth that responds to the lightest rein aid. She'll canter on cue but never rushes, making her the ultimate confidence-builder. Her only quirk: she hates puddles and will detour around them like a cat.",
    suitableFor:
      "Complete beginners, children (12+), or timid adults who need a safe, patient schoolmaster to fall in love with riding.",
    availability: "available",
    images: [
      "https://images.unsplash.com/photo-1534773728080-33d31da27ae5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598974357801-cbca100e65d3?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];
