'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import { BeautyHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: BeautyHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(data.navLinks[0]?.href ?? '/');

  useEffect(() => {
    const allTargets = [
      ...data.navLinks.filter((item) => item.href.startsWith('/#')).map((item) => item.href),
      ...(data.ctaHref.startsWith('/#') ? [data.ctaHref] : []),
    ].map((href) => ({
      href,
      id: href.replace('/#', ''),
    }));

    const onScroll = () => {
      const y = window.scrollY;

      setShowSticky((prev) => {
        if (!prev && y > 150) return true;
        if (prev && y < 100) return false;
        return prev;
      });

      if (y < 160) {
        setActiveHref(data.navLinks[0]?.href ?? '/');
        return;
      }

      const scrollPos = y + 180;
      let matched = data.navLinks[0]?.href ?? '/';
      let bestTop = -1;

      for (const item of allTargets) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop >= bestTop) {
          bestTop = el.offsetTop;
          matched = item.href;
        }
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) {
        const lastNav = data.navLinks[data.navLinks.length - 1];
        if (lastNav) matched = lastNav.href;
      }

      setActiveHref(matched);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [data.navLinks, data.ctaHref]);

  const isCtaActive = activeHref === data.ctaHref;

  const mobileDrawer = mobileOpen && (
    <div className="md:hidden absolute left-0 right-0 top-full z-50 bg-[var(--color-bg-main)] border-b border-[var(--color-border)] px-4 py-5 space-y-4 shadow-lg">
      <nav className="flex flex-col gap-2">
        {data.navLinks.map((link, idx) => {
          const isActive = activeHref === link.href;
          return (
            <Link
              key={`mob-${link.id}-${idx}`}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold'
                  : 'font-medium text-[var(--color-heading)] hover:text-[var(--color-primary)]'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href={data.ctaHref}
        onClick={() => setMobileOpen(false)}
        className={`inline-block rounded-lg px-5 py-2.5 text-xs font-semibold transition-all ${
          isCtaActive
            ? 'bg-[var(--color-primary)] text-white ring-2 ring-[var(--color-accent)]'
            : 'bg-[var(--color-accent)] text-[var(--color-heading)]'
        }`}
      >
        {data.ctaLabel}
      </Link>
    </div>
  );

  return (
    <>
      {/* 1. Original Static Top Header */}
      <header className="relative z-40 w-full bg-[var(--color-bg-main)] border-b border-[var(--color-border)] py-5">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex items-center justify-between gap-6">
          <nav className="hidden md:flex flex-col gap-1 text-xs tracking-wide text-[var(--color-heading)]">
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`top-${link.id}-${idx}`}
                  href={link.href}
                  className={`hover:text-[var(--color-primary)] transition-colors w-fit ${
                    isActive
                      ? 'underline underline-offset-4 font-semibold text-[var(--color-primary)]'
                      : ''
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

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

          <div className="hidden md:flex items-center">
            <Link
              href={data.ctaHref}
              className={`rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors ${
                isCtaActive
                  ? 'bg-[var(--color-primary)] text-white ring-2 ring-[var(--color-accent)] ring-offset-2'
                  : 'bg-[var(--color-accent)] text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white'
              }`}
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

        {/* Floating overlay dropdown (never pushes Hero down) */}
        {!showSticky && mobileDrawer}
      </header>

      {/* 2. Fixed Compact Sticky Bar */}
      <div
        aria-hidden={!showSticky}
        className={`fixed top-0 left-0 right-0 z-50 bg-[#fffbfa]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm transition-all duration-300 ${
          showSticky
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between gap-6">
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-xs tracking-wide">
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`sticky-${link.id}-${idx}`}
                  href={link.href}
                  tabIndex={showSticky ? 0 : -1}
                  className={`relative rounded-full px-3.5 py-1.5 transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold'
                      : 'text-[var(--color-heading)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg-soft)]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-[var(--color-primary)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            tabIndex={showSticky ? 0 : -1}
            className="flex items-center shrink-0"
          >
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={320}
              height={88}
              unoptimized
              className="h-11 sm:h-12 md:h-14 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center">
            <Link
              href={data.ctaHref}
              tabIndex={showSticky ? 0 : -1}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all shadow-sm ${
                isCtaActive
                  ? 'bg-[var(--color-primary)] text-white ring-2 ring-[var(--color-accent)] ring-offset-2'
                  : 'bg-[var(--color-accent)] text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white'
              }`}
            >
              {data.ctaLabel}
            </Link>
          </div>

          <button
            type="button"
            tabIndex={showSticky ? 0 : -1}
            aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {/* Floating overlay dropdown on sticky bar too */}
        {showSticky && mobileDrawer}
      </div>
    </>
  );
}
