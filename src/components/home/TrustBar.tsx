import type { Dictionary } from "@/lib/i18n";
import { Container } from "@/components/ui/Section";
import { reviews } from "@/content/reviews";

function average(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export interface TrustBarProps {
  dict: Dictionary;
}

export function TrustBar({ dict }: TrustBarProps) {
  const rating = average(reviews.map((r) => r.rating));
  const count = reviews.length;

  const items = [
    {
      headline: (
        <span className="flex items-center gap-2">
          <span aria-hidden className="tracking-[0.1em] text-gold">
            ★★★★★
          </span>
          <span className="font-display text-xl text-olive">
            {rating.toFixed(1)}
          </span>
        </span>
      ),
      label: dict.trustBar.ratedBy.replace("{count}", String(count)),
    },
    {
      headline: <span className="font-display text-xl text-olive">{dict.trustBar.fise}</span>,
      label: dict.trustBar.fiseLabel,
    },
    {
      headline: <span className="font-display text-xl text-olive">{dict.trustBar.weather}</span>,
      label: dict.trustBar.weatherLabel,
    },
  ];

  return (
    <div className="relative border-y border-olive/8 bg-sand/80 backdrop-blur-sm">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent"
      />
      <Container>
        <ul className="grid grid-cols-1 divide-y divide-olive/8 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex flex-col items-center gap-1.5 py-7 text-center sm:px-8"
            >
              {item.headline}
              <span className="font-sans text-[0.68rem] uppercase tracking-[0.18em] text-olive/50">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

export default TrustBar;
