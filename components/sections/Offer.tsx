'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { BeautyOfferData } from '@/types/templates.types';

interface OfferProps {
  data: BeautyOfferData;
}

export function Offer({ data }: OfferProps) {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(true);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="offer"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="mb-8 lg:mb-10">
          <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.06] text-[var(--color-heading)]">
            {data.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Stacked Jars Photo + Overlapping Promo Marquee Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[11/12] w-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            {/* Overlapping Accent Card at Upper-Right */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:top-6 sm:-right-4 sm:max-w-[270px] rounded-2xl bg-[var(--color-accent)] text-[var(--color-heading)] border border-[var(--color-border)] shadow-lg overflow-hidden">
              <div className="py-2 border-b border-[var(--color-heading)]/20 overflow-hidden">
                <div className="animate-marquee flex items-center gap-4 text-xs font-semibold whitespace-nowrap">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`omq-${idx}`}>{data.marqueeText}</span>
                  ))}
                </div>
              </div>
              <p className="p-4 font-display-title text-xl leading-snug text-[var(--color-heading)]">
                {data.cardText}
              </p>
            </div>
          </div>

          {/* Right: Intro Copy + Pill-Input Form */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text)]">
              {data.introText}
            </p>

            {submitted ? (
              <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 space-y-2">
                <h3 className="font-display-title text-2xl font-semibold text-[var(--color-primary)]">
                  {data.successTitle}
                </h3>
                <p className="text-sm text-[var(--color-text)]">{data.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={data.firstNamePlaceholder}
                  className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)]"
                />
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={data.lastNamePlaceholder}
                  className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.emailPlaceholder}
                  className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm text-[var(--color-heading)] focus:outline-none focus:border-[var(--color-primary)]"
                />

                <label className="flex items-start gap-2.5 pt-1 text-xs text-[var(--color-text-muted)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={subscribed}
                    onChange={(e) => setSubscribed(e.target.checked)}
                    className="mt-0.5 accent-[var(--color-primary)]"
                  />
                  <span>{data.checkboxLabel}</span>
                </label>

                <button
                  type="submit"
                  className="w-full rounded-full py-3.5 text-xs uppercase tracking-[0.18em] font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
                >
                  {data.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

