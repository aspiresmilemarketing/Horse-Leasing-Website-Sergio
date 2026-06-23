"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  q: string;
  a: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

/**
 * Accessible, multi-open expandable list. Each row is a real `<button>` with
 * `aria-expanded`/`aria-controls` pointing at a labelled region. Height +
 * opacity animate on toggle, and the chevron rotates when open. Keyboard
 * accessible by virtue of the native button (Enter/Space toggle).
 */
export function Accordion({ items, className }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div className={cn("divide-y divide-olive/12 border-y border-olive/12", className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const triggerId = `${baseId}-trigger-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={i}>
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-5 text-left",
                  "font-display text-lg leading-snug text-olive",
                  "transition-colors hover:text-olive-deep",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
                )}
              >
                <span>{item.q}</span>
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className={cn(
                    "h-5 w-5 shrink-0 text-gold transition-transform duration-300 ease-out",
                    isOpen && "rotate-180",
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-10 font-sans text-base leading-relaxed text-olive/70">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
