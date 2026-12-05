import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function SocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  if (platform === 'facebook') return <FaFacebookF size={14} />;
  if (platform === 'instagram') return <FaInstagram size={14} />;
  if (platform === 'youtube') return <FaYoutube size={14} />;
  return <FaTiktok size={14} />;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-[var(--color-primary-deep)] text-[#fffbfa] pt-12 pb-10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-12">
        {/* Top Row: 3 Columns (Links | Contact | Circular Social Icons) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <ul className="md:col-span-4 space-y-2 text-xs">
            {data.quickLinks.map((item, idx) => (
              <li key={`${item.id}-${idx}`}>
                <Link
                  href={item.href}
                  className="underline underline-offset-4 text-[#f6e6e9] hover:text-[var(--color-accent)] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="md:col-span-4 space-y-1.5 text-xs text-[#f6e6e9]">
            <a
              href={data.phoneHref}
              className="block underline underline-offset-4 hover:text-[var(--color-accent)] transition-colors"
            >
              {data.phone}
            </a>
            <a
              href={data.emailHref}
              className="block underline underline-offset-4 hover:text-[var(--color-accent)] transition-colors"
            >
              {data.email}
            </a>
            <p className="text-[#d9c1c6] pt-1">{data.address}</p>
          </div>

          <div className="md:col-span-4 flex md:justify-end items-center gap-3">
            {data.socialLinks.map((social, idx) => (
              <a
                key={`${social.id}-${idx}`}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[var(--color-accent)] hover:text-[var(--color-heading)] transition-colors"
              >
                <SocialIcon platform={social.platform} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Row: Brand Logo Left | Copyright Right */}
        <div className="pt-8 border-t border-[#d49b6a]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={320}
              height={88}
              unoptimized
              className="h-14 sm:h-16 md:h-20 w-auto object-contain"
            />
          </div>

          <p className="text-xs text-[#d9c1c6]">
            {data.copyright} {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--color-accent)] hover:text-white transition-colors"
            >
              {data.poweredByLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
