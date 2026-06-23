export type TeamMember = {
  name: string;
  role: string;
  credentials: string[];
  bio: string;
  photo: string;
};

export const team: TeamMember[] = [
  {
    name: "Alessandra Ferraro",
    role: "Founder & Head Instructor",
    credentials: [
      "FISE-certified riding instructor (Level 3)",
      "Competed to 1.40m showjumping nationally",
      "Sanfratellano breed specialist and Nebrodi conservation advocate",
      "Former assistant trainer at Centro Ippico Ambelia",
    ],
    bio: "Born in the hills above Cefalù, Alessandra grew up riding Sanfratellano ponies bareback through the Nebrodi forests before training formally in Rome and competing across Italy. After a decade on the national showjumping circuit she returned to Sicily with a mission: to make quality horses accessible without the burden of ownership, and to bring international attention to the Sanfratellano breed. She oversees every horse match personally and still teaches six days a week.",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Davide Lo Presti",
    role: "Yard Manager & Sport-Horse Trainer",
    credentials: [
      "FISE-certified trainer (jumping and eventing)",
      "FEI Course Designer Level 1",
      "Equine nutrition diploma (Università di Messina)",
    ],
    bio: "Davide manages the day-to-day operations of the yard — from feed schedules at dawn to late-evening health checks. A former eventing rider who transitioned into coaching after injury, he brings a meticulous eye to horse welfare and an infectious enthusiasm to every flatwork session. He designed the cross-country course on the property and is the person you'll WhatsApp at 10 pm when your horse looks a bit off.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
];
