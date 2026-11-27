import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { BeautyTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { AboutUs } from '@/components/sections/AboutUs';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Services } from '@/components/sections/Services';
import { Offer } from '@/components/sections/Offer';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as BeautyTemplateData;
  const sections = data.categories.Beauty.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.BeautyHero2} />,
    Marquee: <Marquee data={sections.Marquee.variants.BeautyMarquee2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.BeautyAboutUs2} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.BeautyWhyChooseUs2} />,
    Services: <Services data={sections.Services.variants.BeautyServices2} />,
    Offer: <Offer data={sections.Offer.variants.BeautyOffer2} />,
    Testimonials: <Testimonials data={sections.Testimonials.variants.BeautyTestimonials2} />,
    Contact: <Contact data={sections.Contact.variants.BeautyContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
