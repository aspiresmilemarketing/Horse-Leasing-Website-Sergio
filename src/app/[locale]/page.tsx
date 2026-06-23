import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-4 bg-olive px-6 text-center text-cream">
      <p className="text-sm uppercase tracking-widest text-gold">
        {dict.hero.eyebrow}
      </p>
      <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-cream sm:text-5xl">
        {dict.hero.headline}
      </h1>
      <p className="max-w-xl text-lg text-cream/75">{dict.hero.sub}</p>
      <p className="mt-6 text-xs uppercase tracking-widest text-cream/60">
        Locale: {locale}
      </p>
    </section>
  );
}
