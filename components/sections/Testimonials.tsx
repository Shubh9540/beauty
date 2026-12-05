'use client';

import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { BeautyTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: BeautyTestimonialsData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Testimonials({ data }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="w-full py-8 lg:py-14 bg-[var(--color-primary)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-8 lg:mb-10"
        >
          <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.38] text-[#fffbfa]">
            {data.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <motion.article
              key={`${item.id}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: EASE }}
              className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[var(--color-accent)]" aria-hidden="true">
                  <FaStar size={14} />
                  <FaStar size={14} />
                  <FaStar size={14} />
                  <FaStar size={14} />
                  <FaStar size={14} />
                </div>

                <blockquote className="font-display-title text-2xl leading-snug text-[var(--color-heading)]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
                {item.authorName}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
