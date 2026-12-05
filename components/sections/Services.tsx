'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BeautyServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: BeautyServicesData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Services({ data }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const portraitParallax = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-soft)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 8 Columns: Top Serif Statement + 3 Animated Ritual Steps + Bottom Split */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="inline-flex flex-col mb-4">
                <span className="text-xs font-medium tracking-wide text-[var(--color-primary)]">
                  {data.eyebrow}
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                  className="h-0.5 w-full bg-[var(--color-accent)] origin-left mt-1"
                />
              </div>
              <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.45] text-[var(--color-heading)] max-w-2xl">
                {data.title}
              </h2>
            </motion.div>

            {/* 3 Animated Ritual Step Cards filling the middle space */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.steps.map((step, idx) => (
                <motion.div
                  key={`${step.id}-${idx}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: EASE }}
                  className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-4 sm:p-5 shadow-sm hover:-translate-y-1 hover:border-[var(--color-primary)] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary-soft)] text-xs font-bold text-[var(--color-primary)]">
                      {step.number}
                    </span>
                    <span className="h-0.5 w-8 rounded-full bg-[var(--color-accent)]" />
                  </div>
                  <h3 className="font-display-title text-2xl font-semibold text-[var(--color-heading)] leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--color-text-muted)] mt-1.5">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                className="sm:col-span-5 space-y-5"
              >
                <p className="text-sm leading-relaxed text-[var(--color-text)]">
                  {data.description}
                </p>
                <Link
                  href={data.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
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

              {/* Bottom-Center Cream Swatch */}
              <motion.div
                initial={{ opacity: 0, x: -24, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
                className="sm:col-span-7"
              >
                <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm group">
                  <Image
                    src={data.swatchImage}
                    alt={data.swatchImageAlt}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right 4 Columns: Tall Vertical Portrait with Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full min-h-[340px] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm group">
              <motion.div
                style={{ y: portraitParallax }}
                className="relative w-full h-[114%] -top-[7%]"
              >
                <Image
                  src={data.portraitImage}
                  alt={data.portraitImageAlt}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
