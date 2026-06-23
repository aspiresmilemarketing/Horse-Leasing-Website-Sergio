export type Step = {
  n: number;
  title: string;
  body: string;
};

export const steps: Step[] = [
  {
    n: 1,
    title: "Enquire",
    body: "Fill in our short form or send us a WhatsApp message telling us about your riding experience, goals, and preferred dates.",
  },
  {
    n: 2,
    title: "Send Us a Riding Video",
    body: "Share a short clip of you riding so we can assess your current level and start thinking about the right horse for you.",
  },
  {
    n: 3,
    title: "We Match You to a Horse",
    body: "Based on your video, experience, and ambitions, we'll suggest one or two horses and explain why they're a good fit.",
  },
  {
    n: 4,
    title: "Trial Period",
    body: "Visit the yard for a trial ride — or a few — so you and the horse can get to know each other before any commitment.",
  },
  {
    n: 5,
    title: "Lease Agreement",
    body: "Once you're happy, we'll draw up a clear lease contract covering duration, inclusions, and terms — no surprises.",
  },
  {
    n: 6,
    title: "Start Riding",
    body: "Collect your schedule, meet the team, and begin your partnership — whether that's your first ever canter or your next 1.30m class.",
  },
];
