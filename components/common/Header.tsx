'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import { BeautyHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: BeautyHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full bg-[var(--color-bg-main)] border-b border-[var(--color-border)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-5 flex items-center justify-between gap-6">
        {/* Left: Stacked Vertical Nav Links (wh-1153 signature, zero login) */}
        <nav className="hidden md:flex flex-col gap-1 text-xs tracking-wide text-[var(--color-heading)]">
          {data.navLinks.map((link, idx) => (
            <Link
              key={`${link.id}-${idx}`}
              href={link.href}
              className={`hover:text-[var(--color-primary)] transition-colors w-fit ${
                idx === 0 ? 'underline underline-offset-4 font-medium' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Center: Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={320}
            height={88}
            unoptimized
            className="h-14 sm:h-16 md:h-20 w-auto object-contain"
          />
        </Link>

        {/* Right: Single Clean CTA Pill (No Login) */}
        <div className="hidden md:flex items-center">
          <Link
            href={data.ctaHref}
            className="rounded-lg px-5 py-2.5 text-xs font-semibold bg-[var(--color-accent)] text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
          >
            {data.ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[var(--color-bg-main)] border-t border-[var(--color-border)] px-4 py-5 space-y-4">
          <nav className="flex flex-col gap-3">
            {data.navLinks.map((link, idx) => (
              <Link
                key={`${link.id}-${idx}`}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href={data.ctaHref}
            onClick={() => setMobileOpen(false)}
            className="inline-block rounded-lg px-5 py-2.5 text-xs font-semibold bg-[var(--color-accent)] text-[var(--color-heading)]"
          >
            {data.ctaLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
