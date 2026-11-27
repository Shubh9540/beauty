'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BeautyAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: BeautyAboutUsData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
        {/* Top Asymmetric Row: Eyebrow Left + Large Serif Statement Right */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[var(--color-primary)]">
              {data.eyebrow}
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.12] text-[var(--color-heading)]">
              {data.statement}
            </h2>
          </div>
        </motion.div>

        {/* Bottom Asymmetric Row: Square Image with Floral Badge Left + Accent Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-4 relative">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>

            {/* Decorative 6-Petal Floral Badge overlapping top-right */}
            <svg
              viewBox="0 0 80 80"
              className="w-16 h-16 absolute -top-6 -right-4 text-[var(--color-primary)] drop-shadow-sm pointer-events-none"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="40" cy="18" r="11" />
              <circle cx="59" cy="29" r="11" />
              <circle cx="59" cy="51" r="11" />
              <circle cx="40" cy="62" r="11" />
              <circle cx="21" cy="51" r="11" />
              <circle cx="21" cy="29" r="11" />
              <circle cx="40" cy="40" r="9" fill="#d49b6a" />
            </svg>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-2xl bg-[var(--color-primary-soft)] border border-[var(--color-border)] p-6 sm:p-7 space-y-5">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--color-heading)]">
                {data.promoText}
              </p>
              <Link
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
              >
                <span>{data.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
