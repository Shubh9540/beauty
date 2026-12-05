export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  quickLinks: NavLinkItem[];
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  socialLinks: SocialLinkItem[];
  copyright: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface BeautyHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface BeautyHeroData {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  heroImage: string;
  heroImageAlt: string;
  cardTitle: string;
  cardBullets: string[];
  thumbImage: string;
  thumbImageAlt: string;
}

export interface BeautyMarqueeData {
  text: string;
}

export interface BeautyAboutUsData {
  eyebrow: string;
  statement: string;
  image: string;
  imageAlt: string;
  promoText: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface WhyChooseUsRowItem {
  id: string;
  title: string;
  description: string;
}

export interface BeautyWhyChooseUsData {
  title: string;
  rows: WhyChooseUsRowItem[];
}

export interface HowItWorksStepItem {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface BeautyServicesData {
  eyebrow: string;
  title: string;
  steps: HowItWorksStepItem[];
  description: string;
  ctaLabel: string;
  ctaHref: string;
  swatchImage: string;
  swatchImageAlt: string;
  portraitImage: string;
  portraitImageAlt: string;
}

export interface BeautyOfferData {
  title: string;
  image: string;
  imageAlt: string;
  marqueeText: string;
  cardText: string;
  introText: string;
  firstNamePlaceholder: string;
  lastNamePlaceholder: string;
  emailPlaceholder: string;
  checkboxLabel: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
}

export interface BeautyTestimonialsData {
  title: string;
  items: TestimonialItem[];
}

export interface BeautyContactData {
  title: string;
  introText: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  firstNamePlaceholder: string;
  lastNamePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
  image: string;
  imageAlt: string;
}

export interface HomeComponentEntry {
  key: 'Hero' | 'Marquee' | 'AboutUs' | 'WhyChooseUs' | 'Services' | 'Offer' | 'Testimonials' | 'Contact';
  component: string;
}

export interface BeautyTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    Beauty: {
      sections: {
        Header: {
          variants: {
            BeautyHeader2: BeautyHeaderData;
          };
        };
        Hero: {
          variants: {
            BeautyHero2: BeautyHeroData;
          };
        };
        Marquee: {
          variants: {
            BeautyMarquee2: BeautyMarqueeData;
          };
        };
        AboutUs: {
          variants: {
            BeautyAboutUs2: BeautyAboutUsData;
          };
        };
        WhyChooseUs: {
          variants: {
            BeautyWhyChooseUs2: BeautyWhyChooseUsData;
          };
        };
        Services: {
          variants: {
            BeautyServices2: BeautyServicesData;
          };
        };
        Offer: {
          variants: {
            BeautyOffer2: BeautyOfferData;
          };
        };
        Testimonials: {
          variants: {
            BeautyTestimonials2: BeautyTestimonialsData;
          };
        };
        Contact: {
          variants: {
            BeautyContact2: BeautyContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
