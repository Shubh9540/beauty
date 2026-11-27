'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BeautyServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: BeautyServicesData;
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 8 Columns: Top Serif Statement + Bottom Split (Text/CTA + Cream Swatch) */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-8">
            <div className="mb-8 lg:mb-10">
              <span className="inline-block text-xs font-medium tracking-wide text-[var(--color-primary)] mb-4">
                {data.eyebrow}
              </span>
              <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] text-[var(--color-heading)] max-w-2xl">
                {data.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <div className="sm:col-span-5 space-y-5">
                <p className="text-sm leading-relaxed text-[var(--color-text)]">
                  {data.description}
                </p>
                <Link
                  href={data.ctaHref}
                  className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
                >
                  <span>{data.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="sm:col-span-7">
                <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
                  <Image
                    src={data.swatchImage}
                    alt={data.swatchImageAlt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Tall Vertical Portrait Spanning Full Height */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full min-h-[340px] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
              <Image
                src={data.portraitImage}
                alt={data.portraitImageAlt}
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
