import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Trinàcria — Horse Leasing in Sicily",
    template: "%s · Trinàcria",
  },
  description:
    "Discover premium horse leasing experiences in Sicily. Trinàcria offers curated equine partnerships on the beautiful island of Sicily.",
};

// Minimal passthrough root layout. The <html>/<body> elements, fonts and
// per-locale lang attribute live in src/app/[locale]/layout.tsx.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
