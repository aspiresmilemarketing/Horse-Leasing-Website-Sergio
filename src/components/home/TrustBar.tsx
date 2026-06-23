import { Container } from "@/components/ui/Section";
import { reviews } from "@/content/reviews";

function average(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

/**
 * Slim sand band directly under the hero carrying three confidence cues:
 * the aggregate review score, FISE affiliation, and the year-round riding
 * window. Hairline gold dividers separate the nuggets on wide screens.
 */
export function TrustBar() {
  const rating = average(reviews.map((r) => r.rating));
  const count = reviews.length;

  const items = [
    {
      headline: (
        <span className="flex items-center gap-2">
          <span aria-hidden className="text-gold tracking-[0.1em]">
            ★★★★★
          </span>
          <span className="font-display text-lg text-olive">
            {rating.toFixed(1)}
          </span>
        </span>
      ),
      label: `Rated by ${count} riders`,
    },
    {
      headline: <span className="font-display text-lg text-olive">FISE Affiliated</span>,
      label: "Certified Italian equestrian federation",
    },
    {
      headline: <span className="font-display text-lg text-olive">10–11 months</span>,
      label: "Of rideable weather every year",
    },
  ];

  return (
    <div className="border-y border-olive/10 bg-sand">
      <Container>
        <ul className="grid grid-cols-1 divide-y divide-olive/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex flex-col items-center gap-1 py-6 text-center sm:px-6"
            >
              {item.headline}
              <span className="font-sans text-xs uppercase tracking-[0.16em] text-olive/55">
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
