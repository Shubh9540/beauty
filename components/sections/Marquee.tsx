'use client';

import { BeautyMarqueeData } from '@/types/templates.types';

interface MarqueeProps {
  data: BeautyMarqueeData;
}

function FlowerMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 text-[var(--color-primary)] shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="5" r="3" />
      <circle cx="12" cy="19" r="3" />
      <circle cx="5" cy="12" r="3" />
      <circle cx="19" cy="12" r="3" />
      <circle cx="12" cy="12" r="2.2" fill="#d49b6a" />
    </svg>
  );
}

export function Marquee({ data }: MarqueeProps) {
  const items = Array.from({ length: 10 });

  return (
    <div className="w-full bg-[var(--color-bg-soft)] border-y border-[var(--color-border)] py-3.5 overflow-hidden">
      <div className="animate-marquee flex items-center gap-8">
        {items.map((_, idx) => (
          <div
            key={`mq-${idx}`}
            className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wide text-[var(--color-heading)] whitespace-nowrap"
          >
            <FlowerMark />
            <span>{data.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

