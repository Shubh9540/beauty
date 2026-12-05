'use client';

import { FormEvent, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BeautyContactData } from '@/types/templates.types';

interface ContactProps {
  data: BeautyContactData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Contact({ data }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const flowerRotate = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Intro + Pill Inputs Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
              {data.introText}
            </p>

            {submitted ? (
              <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 space-y-3">
                <h3 className="font-display-title text-2xl font-semibold text-[var(--color-primary)]">
                  {data.successTitle}
                </h3>
                <p className="text-sm text-[var(--color-text)]">{data.successMessage}</p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full px-5 py-2.5 text-xs font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors"
                >
                  {data.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={data.firstNamePlaceholder}
                  className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                />
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={data.lastNamePlaceholder}
                  className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.emailPlaceholder}
                  className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                />
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.messagePlaceholder}
                  className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3.5 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                />
                <button
                  type="submit"
                  className="w-full rounded-full py-3.5 text-xs uppercase tracking-[0.18em] font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
                >
                  {data.submitLabel}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Tall Portrait Photo with Scroll-Rotating 6-Petal Floral Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 lg:col-start-8 relative"
          >
            <div className="relative aspect-[5/6] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            {/* Scroll-Rotating 6-Petal Floral Badge overlapping bottom-left */}
            <motion.svg
              style={{ rotate: flowerRotate }}
              viewBox="0 0 80 80"
              className="w-16 h-16 absolute -bottom-5 -left-5 text-[var(--color-primary)] drop-shadow-sm pointer-events-none"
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
        </div>
      </div>
    </section>
  );
}
