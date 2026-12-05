'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BeautyHeroData } from '@/types/templates.types';

interface HeroProps {
  data: BeautyHeroData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ data }: HeroProps) {
  return (
    <section className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left ~33% Column: Staggered Editorial Entrance */}
          <div className="lg:col-span-4 space-y-5 pb-2">
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-display-title text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.22] text-[var(--color-heading)]"
            >
              {data.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
              className="text-sm leading-relaxed text-[var(--color-text)] max-w-sm"
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
              className="pt-1"
            >
              <Link
                href={data.ctaHref}
                className="group inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold bg-[var(--color-accent)] text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white transition-colors shadow-sm"
              >
                <span>{data.ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="inline-block group-hover:translate-x-1 transition-transform duration-200"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right ~67% Column: Portrait + Floating Product Card Pair */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="lg:col-span-8 relative"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
              <Image
                src={data.heroImage}
                alt={data.heroImageAlt}
                fill
                unoptimized
                priority
                className="object-cover"
              />

              {/* Overlapping Bottom-Right Floating Product Card Pair */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
                className="hidden sm:block absolute bottom-4 right-4 max-w-[440px]"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-stretch gap-3"
                >
                  <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-4 shadow-md flex flex-col justify-center min-w-[210px] hover:-translate-y-0.5 transition-transform">
                    <h2 className="font-display-title text-xl font-semibold text-[var(--color-heading)] leading-tight">
                      {data.cardTitle}
                    </h2>
                    <ul className="mt-2 space-y-1 text-xs text-[var(--color-text)] list-disc list-inside">
                      {data.cardBullets.map((bullet, idx) => (
                        <li key={`${bullet}-${idx}`}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-md shrink-0 hover:-translate-y-0.5 transition-transform">
                    <Image
                      src={data.thumbImage}
                      alt={data.thumbImageAlt}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Mobile Fallback for Floating Card Pair */}
            <div className="flex sm:hidden items-center gap-3 mt-4 rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-3">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[var(--color-border)]">
                <Image
                  src={data.thumbImage}
                  alt={data.thumbImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display-title text-lg font-semibold text-[var(--color-heading)]">
                  {data.cardTitle}
                </h2>
                <ul className="mt-1 space-y-0.5 text-xs text-[var(--color-text)] list-disc list-inside">
                  {data.cardBullets.map((bullet, idx) => (
                    <li key={`${bullet}-m-${idx}`}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
