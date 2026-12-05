'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { BeautyAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: BeautyAboutUsData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.55;
  const end = Math.min(start + 0.18, 0.78);
  const color = useTransform(progress, [start, end], ['#d4b2b9', '#240c12']);

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function AboutUs({ data }: AboutUsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 45%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const words = data.statement.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-10">
        {/* Top Asymmetric Row: Eyebrow Left + Scroll-Revealed Serif Statement Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-medium tracking-wide text-[var(--color-primary)]">
              {data.eyebrow}
            </p>
          </motion.div>

          <div className="lg:col-span-8">
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.28]">
              {words.map((word, idx) => (
                <ScrollWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={words.length}
                  progress={scrollYProgress}
                />
              ))}
            </h2>
          </div>
        </div>

        {/* Bottom Asymmetric Row: Curtain-Unveil Photo + Drawn Connecting Arc + Spring Promo Card */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Square Photo with Smooth Scale & Lift Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="lg:col-span-4 relative"
          >
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-soft)] shadow-sm group">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Continuously Spinning 6-Petal Floral Badge */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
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
            </motion.svg>
          </motion.div>

          {/* Center Connecting Scroll-Drawn Botanical Curve (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 items-center justify-center self-center pointer-events-none">
            <svg viewBox="0 0 320 120" className="w-full h-auto" fill="none">
              <path
                d="M 10 90 C 95 20, 210 110, 310 35"
                stroke="#edd8dc"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <motion.path
                d="M 10 90 C 95 20, 210 110, 310 35"
                stroke="#8c162b"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: lineProgress }}
              />
              <motion.circle
                cx="310"
                cy="35"
                r="5"
                fill="#d49b6a"
                style={{ scale: lineProgress }}
              />
            </svg>
          </div>

          {/* Right Promo Card with Spring Entrance */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl bg-[var(--color-primary-soft)] border border-[var(--color-border)] p-6 sm:p-7 space-y-5 shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--color-heading)]">
                {data.promoText}
              </p>
              <Link
                href={data.ctaHref}
                className="group inline-flex items-center gap-2 rounded-lg border border-[var(--color-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
              >
                <span>{data.ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="inline-block group-hover:translate-x-1 transition-transform duration-200"
                >
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
