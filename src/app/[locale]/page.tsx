import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { WhySicily } from "@/components/home/WhySicily";
import { LeaseTiers } from "@/components/home/LeaseTiers";
import { FeaturedHorses } from "@/components/home/FeaturedHorses";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhatsIncluded } from "@/components/home/WhatsIncluded";
import { MeetTheTeam } from "@/components/home/MeetTheTeam";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqTeaser } from "@/components/home/FaqTeaser";
import { EnquiryCta } from "@/components/home/EnquiryCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIt = locale === "it";

  const title = isIt
    ? "Trinàcria — Noleggio cavalli in Sicilia"
    : "Trinàcria — Horse Leasing in Sicily | Lease a Horse in Sicily";
  const description = isIt
    ? "Noleggia un cavallo in Sicilia con cura completa inclusa — dal tempo libero alla competizione. Cavalca sotto il sole siciliano tutto l'anno."
    : "Horse leasing in Sicily with all care included — from leisure hacks to competition partners. Lease a horse in Sicily and ride under the sun all year round.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", it: "/it" },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: isIt ? "it_IT" : "en_GB",
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const loc: Locale = locale;
  const dict = getDictionary(loc);

  return (
    <>
      <Hero locale={loc} dict={dict} />
      <TrustBar dict={dict} />
      <WhySicily locale={loc} dict={dict} />
      <LeaseTiers locale={loc} dict={dict} />
      <FeaturedHorses locale={loc} dict={dict} />
      <HowItWorks locale={loc} dict={dict} />
      <WhatsIncluded dict={dict} />
      <MeetTheTeam locale={loc} dict={dict} />
      <Testimonials dict={dict} />
      <FaqTeaser locale={loc} dict={dict} />
      <EnquiryCta locale={loc} dict={dict} />
    </>
  );
}
