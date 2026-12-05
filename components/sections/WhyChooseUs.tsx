'use client';

import { motion } from 'framer-motion';
import { BeautyWhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: BeautyWhyChooseUsData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-8 lg:mb-10"
        >
          <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.38] text-[var(--color-heading)]">
            {data.title}
          </h2>
        </motion.div>

        <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
          {data.rows.map((row, idx) => (
            <motion.div
              key={`${row.id}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE }}
              className="group py-5 sm:py-6 px-2 -mx-2 rounded-xl grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-center hover:bg-[var(--color-bg-soft)] transition-colors duration-200"
            >
              <h3 className="md:col-span-7 font-display-title text-2xl sm:text-3xl font-normal leading-[1.38] text-[var(--color-primary)] group-hover:translate-x-1.5 transition-transform duration-200">
                {row.title}
              </h3>
              <p className="md:col-span-5 text-sm leading-relaxed text-[var(--color-text)]">
                {row.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
