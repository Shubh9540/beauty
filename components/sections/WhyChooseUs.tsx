'use client';

import { BeautyWhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: BeautyWhyChooseUsData;
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="mb-8 lg:mb-10">
          <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.06] text-[var(--color-heading)]">
            {data.title}
          </h2>
        </div>

        <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
          {data.rows.map((row, idx) => (
            <div
              key={`${row.id}-${idx}`}
              className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-center"
            >
              <h3 className="md:col-span-7 font-display-title text-2xl sm:text-3xl font-normal text-[var(--color-primary)]">
                {row.title}
              </h3>
              <p className="md:col-span-5 text-sm leading-relaxed text-[var(--color-text)]">
                {row.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
