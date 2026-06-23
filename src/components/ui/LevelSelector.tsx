"use client";

import { useId, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

export interface LevelSelectorProps {
  value?: string;
  onChange: (value: string) => void;
  name?: string;
  className?: string;
}

export const LEVEL_OPTIONS = [
  "<1.0m",
  "1.10m",
  "1.20m",
  "1.30m",
  "1.40m+",
] as const;

/**
 * A radio-group of show-jumping competition levels rendered as selectable
 * pills. Implements the ARIA radiogroup pattern: arrow keys move (and select)
 * the active option, roving tabindex keeps a single tab stop, and the selected
 * pill is filled gold.
 */
export function LevelSelector({
  value,
  onChange,
  name,
  className,
}: LevelSelectorProps) {
  const groupId = useId();
  const groupName = name ?? groupId;
  const selectedIndex = LEVEL_OPTIONS.findIndex((o) => o === value);
  // When nothing is selected, the first option is the tab stop.
  const focusIndex = selectedIndex === -1 ? 0 : selectedIndex;

  const move = (delta: number) => {
    const len = LEVEL_OPTIONS.length;
    const start = selectedIndex === -1 ? 0 : selectedIndex;
    const next = (start + delta + len) % len;
    onChange(LEVEL_OPTIONS[next]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      default:
        break;
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Riding level"
      data-name={groupName}
      className={cn("flex flex-wrap gap-2.5", className)}
    >
      {LEVEL_OPTIONS.map((option, i) => {
        const checked = option === value;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={i === focusIndex ? 0 : -1}
            onClick={() => onChange(option)}
            onKeyDown={onKeyDown}
            className={cn(
              "rounded-full px-5 py-2 font-sans text-sm font-medium tracking-wide",
              "transition-[background-color,border-color,color,transform] duration-200 ease-out",
              "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
              "active:translate-y-px",
              checked
                ? "border border-gold bg-gold text-olive shadow-[0_6px_16px_-10px_rgba(201,162,75,0.9)]"
                : "border border-olive/15 bg-sand/50 text-olive/75 hover:border-gold/50 hover:text-olive",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export default LevelSelector;
